import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Polygon, Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { Province, PROVINCES } from '../constants/provinces';

interface MapProps {
  selectedProvince: Province;
  onSelectProvince?: (province: Province) => void;
  userLocation?: { latitude: number; longitude: number } | null;
}

export default function Map({ selectedProvince, onSelectProvince, userLocation }: MapProps) {
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.animateCamera(
        {
          center: {
            latitude: selectedProvince.center.latitude,
            longitude: selectedProvince.center.longitude,
          },
          zoom: selectedProvince.id === 'madhesh' ? 8.2 : 7.6,
          heading: 0,
          pitch: 0,
        },
        { duration: 1000 }
      );
    }
  }, [selectedProvince]);

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude: 28.3949, // Center of Nepal
          longitude: 84.124,
          latitudeDelta: 6.0,
          longitudeDelta: 6.0,
        }}
        customMapStyle={darkMapStyle}
        showsUserLocation={false} // Handled manually with our custom pulsed dot for consistency
        showsCompass={false}
        showsMyLocationButton={false}
      >
        {/* Draw all Provinces */}
        {PROVINCES.map((province) => {
          const isSelected = province.id === selectedProvince.id;
          return (
            <Polygon
              key={province.id}
              coordinates={province.polygon}
              fillColor={isSelected ? `${province.color}25` : 'rgba(15, 23, 42, 0.4)'}
              strokeColor={isSelected ? '#FFFFFF' : `${province.color}80`}
              strokeWidth={isSelected ? 1.2 : 0.8}
              lineDashPattern={isSelected ? [4, 4] : [2, 4]}
              tappable={true}
              onPress={() => onSelectProvince?.(province)}
            />
          );
        })}

        {/* Draw Province Capitals */}
        {PROVINCES.map((province) => {
          const isSelected = province.id === selectedProvince.id;
          return (
            <Marker
              key={`cap-${province.id}`}
              coordinate={{
                latitude: province.center.latitude,
                longitude: province.center.longitude,
              }}
              title={province.name}
              description={`Capital: ${province.capital}`}
              onPress={() => onSelectProvince?.(province)}
            >
              <View style={styles.markerContainer}>
                <View
                  style={[
                    styles.markerDot,
                    {
                      backgroundColor: isSelected ? '#FFFFFF' : province.color,
                      borderColor: province.color,
                      width: isSelected ? 12 : 8,
                      height: isSelected ? 12 : 8,
                      borderRadius: isSelected ? 6 : 4,
                    },
                  ]}
                />
              </View>
            </Marker>
          );
        })}

        {/* User Location Marker (Simulated or Real GPS) */}
        {userLocation && (
          <Marker
            coordinate={{
              latitude: userLocation.latitude,
              longitude: userLocation.longitude,
            }}
            anchor={{ x: 0.5, y: 0.5 }}
          >
            <View style={styles.userLocationContainer}>
              <View style={styles.userLocationPulse} />
              <View style={styles.userLocationDot} />
            </View>
          </Marker>
        )}
      </MapView>
    </View>
  );
}

// Sleek midnight dark theme JSON for Google Maps
const darkMapStyle = [
  {
    elementType: 'geometry',
    stylers: [{ color: '#0F172A' }],
  },
  {
    elementType: 'labels.text.fill',
    stylers: [{ color: '#64748B' }],
  },
  {
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#0F172A' }],
  },
  {
    featureType: 'administrative',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#334155' }],
  },
  {
    featureType: 'administrative.land_parcel',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#475569' }],
  },
  {
    featureType: 'administrative.province',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#475569' }, { weight: 1 }],
  },
  {
    featureType: 'landscape.natural',
    elementType: 'geometry',
    stylers: [{ color: '#0B0F19' }],
  },
  {
    featureType: 'poi',
    elementType: 'geometry',
    stylers: [{ color: '#0B0F19' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#64748B' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#1E293B' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#475569' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#334155' }],
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#1E293B' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#070D19' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#334155' }],
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  markerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
    height: 24,
  },
  markerDot: {
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  userLocationContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 30,
    height: 30,
  },
  userLocationPulse: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#EF4444',
    opacity: 0.25,
  },
  userLocationDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FF3B30',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
});
