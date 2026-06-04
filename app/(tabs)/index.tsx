import React, { useEffect, useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  Platform,
  Dimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location';
import { BlurView } from 'expo-blur';
import Map from '@/components/Map';
import {
  PROVINCES,
  Province,
  getProvinceForCoordinate,
} from '@/constants/provinces';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// Premium Blur Container for Glassmorphic appearance
function GlassmorphicContainer({ children, style }: { children: React.ReactNode; style?: any }) {
  if (Platform.OS === 'web') {
    return <View style={[styles.glassWeb, style]}>{children}</View>;
  }
  return (
    <BlurView intensity={70} tint="dark" style={[styles.glassNative, style]}>
      {children}
    </BlurView>
  );
}

export default function HomeScreen() {
  const [selectedProvince, setSelectedProvince] = useState<Province>(PROVINCES[2]); // Default Bagmati
  const [displayedProvince, setDisplayedProvince] = useState<Province>(PROVINCES[2]); // Separate state for smooth cross-fades
  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingText, setLoadingText] = useState('Initializing Linas Map...');
  const [showSimulator, setShowSimulator] = useState(false);
  const [locationStatus, setLocationStatus] = useState<string>('pending');

  // Animation values
  const fadeAnim = useRef(new Animated.Value(1)).current; // Loading overlay fade
  const cardAnim = useRef(new Animated.Value(SCREEN_HEIGHT)).current; // Details card slide-in
  const detailsFade = useRef(new Animated.Value(1)).current; // Text transition fade

  useEffect(() => {
    detectLocationAndInit();
  }, []);

  const detectLocationAndInit = async () => {
    try {
      setLoadingText('Requesting Location Permissions...');
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        setLocationStatus('denied');
        setLoadingText('Location denied. Loading default (Kathmandu)...');
        simulateDefaultLocation();
        return;
      }

      setLocationStatus('granted');
      setLoadingText('Acquiring current coordinates...');
      
      // Get location with a short timeout to prevent hanging forever
      const location = await Promise.race([
        Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 6000)), // 6s timeout fallback
      ]);

      if (location && location.coords) {
        const { latitude, longitude } = location.coords;
        setUserLocation({ latitude, longitude });
        
        // Find matching province
        const province = getProvinceForCoordinate(latitude, longitude);
        setSelectedProvince(province);
        setDisplayedProvince(province);
        setLoadingText(`Welcome to ${province.name} | Linas`);
      } else {
        setLoadingText('Location request timed out. Loading default (Kathmandu)...');
        simulateDefaultLocation();
      }
    } catch (error) {
      console.warn('Location detection failed:', error);
      setLoadingText('Failed to get location. Loading default...');
      simulateDefaultLocation();
    } finally {
      // Smoothly dismiss loading screen and slide up cards
      setTimeout(() => {
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 0,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.spring(cardAnim, {
            toValue: 0,
            tension: 50,
            friction: 9,
            useNativeDriver: true,
          }),
        ]).start(() => {
          setLoading(false);
        });
      }, 1500);
    }
  };

  const simulateDefaultLocation = () => {
    // Kathmandu coordinates inside Bagmati Province
    const defaultLat = 27.7172;
    const defaultLon = 85.3240;
    
    // Simulate user dot position slightly offset for visual interest
    setUserLocation({ latitude: defaultLat - 0.05, longitude: defaultLon + 0.05 });
    
    const province = getProvinceForCoordinate(defaultLat, defaultLon);
    setSelectedProvince(province);
    setDisplayedProvince(province);
  };

  const handleSelectProvince = (province: Province) => {
    if (province.id === selectedProvince.id) return;

    // 1. Instantly trigger map zoom and active polygon highlight
    setSelectedProvince(province);

    // 2. Cross-fade the details card text content smoothly
    Animated.timing(detailsFade, {
      toValue: 0,
      duration: 120,
      useNativeDriver: true,
    }).start(() => {
      setDisplayedProvince(province);
      Animated.timing(detailsFade, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    });
  };

  // Quick action to center back on user
  const handleRecenterUser = () => {
    if (userLocation) {
      const province = getProvinceForCoordinate(userLocation.latitude, userLocation.longitude);
      handleSelectProvince(province);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Main Map Background */}
      <Map
        selectedProvince={selectedProvince}
        onSelectProvince={handleSelectProvince}
        userLocation={userLocation}
      />

      {/* Recenter Button (shows if user has location) */}
      {userLocation && (
        <TouchableOpacity
          style={styles.recenterButton}
          onPress={handleRecenterUser}
          activeOpacity={0.8}
        >
          <Text style={styles.recenterText}>📍 Recenter Me</Text>
        </TouchableOpacity>
      )}

      {/* Premium Floating Info Card (Slides Up) */}
      <Animated.View
        style={[
          styles.overlayCardContainer,
          { transform: [{ translateY: cardAnim }] },
        ]}
      >
        <GlassmorphicContainer style={styles.cardContent}>
          {/* Handle bar for card styling */}
          <View style={styles.handleBar} />

          {/* Fade transition for text details */}
          <Animated.View style={{ opacity: detailsFade }}>
            {/* Header info */}
            <View style={styles.headerRow}>
              <View>
                <Text style={styles.provinceName}>{displayedProvince.name}</Text>
                <Text style={styles.nepaliName}>{displayedProvince.nepaliName}</Text>
              </View>
              <View
                style={[
                  styles.badge,
                  { backgroundColor: `${displayedProvince.color}25`, borderColor: displayedProvince.color },
                ]}
              >
                <Text style={[styles.badgeText, { color: displayedProvince.color }]}>
                  {displayedProvince.id.toUpperCase()}
                </Text>
              </View>
            </View>

            {/* Quick stats columns */}
            <View style={styles.statsRow}>
              <View style={styles.statColumn}>
                <Text style={styles.statLabel}>CAPITAL</Text>
                <Text style={styles.statValue}>{displayedProvince.capital}</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statColumn}>
                <Text style={styles.statLabel}>POPULATION</Text>
                <Text style={styles.statValue}>{displayedProvince.population}</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statColumn}>
                <Text style={styles.statLabel}>AREA</Text>
                <Text style={styles.statValue}>{displayedProvince.areaKm2} km²</Text>
              </View>
            </View>

            {/* Province description */}
            <Text style={styles.descriptionText}>{displayedProvince.description}</Text>
          </Animated.View>

          {/* Expandable Simulator Section */}
          <TouchableOpacity
            style={styles.simulatorToggle}
            onPress={() => setShowSimulator(!showSimulator)}
            activeOpacity={0.7}
          >
            <Text style={styles.simulatorToggleText}>
              {showSimulator ? '▼ Hide Testing Simulator' : '▲ Open Testing Simulator'}
            </Text>
          </TouchableOpacity>

          {showSimulator && (
            <View style={styles.simulatorGrid}>
              <Text style={styles.simulatorInstructions}>
                Select a province below to trigger a smooth map camera fly-to transition:
              </Text>
              <View style={styles.chipRow}>
                {PROVINCES.map((prov) => {
                  const isSelected = prov.id === selectedProvince.id;
                  return (
                    <TouchableOpacity
                      key={prov.id}
                      style={[
                        styles.chip,
                        isSelected && {
                          backgroundColor: prov.color,
                          borderColor: '#FFFFFF',
                        },
                      ]}
                      onPress={() => handleSelectProvince(prov)}
                      activeOpacity={0.7}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          isSelected && styles.chipTextSelected,
                        ]}
                      >
                        {prov.name.split(' ')[0]}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}
        </GlassmorphicContainer>
      </Animated.View>

      {/* Loading Overlay (fades out) */}
      {loading && (
        <Animated.View style={[styles.loadingOverlay, { opacity: fadeAnim }]}>
          <View style={styles.loadingCard}>
            <ActivityIndicator size="large" color="#EF4444" />
            <Text style={styles.loadingTitle}>LINAS</Text>
            <Text style={styles.loadingSubtitle}>{loadingText}</Text>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
  },
  recenterButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
    zIndex: 100,
  },
  recenterText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
  overlayCardContainer: {
    position: 'absolute',
    bottom: 92, // Shifts card up to float perfectly above the modern bottom tab bar
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: 16,
  },
  glassNative: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
  },
  glassWeb: {
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    backdropFilter: 'blur(20px)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
  },
  cardContent: {
    padding: 20,
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  provinceName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  nepaliName: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 2,
  },
  badge: {
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  statColumn: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 4,
  },
  statLabel: {
    fontSize: 9,
    color: '#64748B',
    fontWeight: 'bold',
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#CBD5E1',
    marginBottom: 20,
  },
  simulatorToggle: {
    borderTopWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    paddingTop: 12,
    alignItems: 'center',
  },
  simulatorToggleText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  simulatorGrid: {
    marginTop: 14,
  },
  simulatorInstructions: {
    fontSize: 11,
    color: '#94A3B8',
    marginBottom: 10,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  chipText: {
    color: '#E2E8F0',
    fontSize: 12,
  },
  chipTextSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#070A13',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  loadingCard: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  loadingTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 20,
    letterSpacing: 3,
  },
  loadingSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 10,
    textAlign: 'center',
  },
});
