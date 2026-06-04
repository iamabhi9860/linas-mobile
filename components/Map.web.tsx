import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { PROVINCES, Province } from '../constants/provinces';

interface MapProps {
  selectedProvince: Province;
  onSelectProvince?: (province: Province) => void;
  userLocation?: { latitude: number; longitude: number } | null;
}

export default function Map({ selectedProvince, onSelectProvince, userLocation }: MapProps) {
  // Map dimensions for scaling
  const width = 600;
  const height = 400;

  // Projection helpers
  const getX = (lon: number) => ((lon - 79.8) / (88.5 - 79.8)) * width;
  const getY = (lat: number) => height - ((lat - 25.8) / (30.8 - 25.8)) * height;

  // Center translation state to simulate camera panning
  const [transform, setTransform] = useState({ scale: 1, x: 0, y: 0 });

  useEffect(() => {
    // Calculate bounding box center of selected province
    const centerX = getX(selectedProvince.center.longitude);
    const centerY = getY(selectedProvince.center.latitude);

    // Zoom in on the active province
    const targetScale = 1.8;
    // Shift map center to center of component viewport (300, 200)
    const targetX = 300 - centerX * targetScale;
    const targetY = 200 - centerY * targetScale;

    setTransform({
      scale: targetScale,
      x: targetX,
      y: targetY,
    });
  }, [selectedProvince]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.webBadge}>WEB PREVIEW MAP (SVG)</Text>
      </View>

      <View style={styles.mapViewport}>
        {/* Decorative Grid Lines */}
        <View style={styles.gridOverlay} pointerEvents="none">
          <View style={styles.gridLineH} />
          <View style={styles.gridLineH} />
          <View style={styles.gridLineH} />
          <View style={styles.gridLineV} />
          <View style={styles.gridLineV} />
          <View style={styles.gridLineV} />
        </View>

        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${width} ${height}`}
          style={{
            transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
            transformOrigin: '0px 0px',
            transition: 'transform 1.2s cubic-bezier(0.25, 1, 0.5, 1)',
          }}
        >
          {/* Graticule Background */}
          <rect width={width} height={height} fill="none" />

          {/* Provinces Polygons */}
          {PROVINCES.map((province) => {
            const isSelected = province.id === selectedProvince.id;
            const pointsString = province.polygon
              .map((pt) => `${getX(pt.longitude)},${getY(pt.latitude)}`)
              .join(' ');

            return (
              <g key={province.id}>
                {/* Glow layer underneath selected province */}
                {isSelected && (
                  <polygon
                    points={pointsString}
                    fill={province.color}
                    opacity={0.3}
                    style={{
                      filter: 'drop-shadow(0px 0px 15px rgba(255, 255, 255, 0.4))',
                    }}
                  />
                )}
                {/* Main Province Polygon */}
                <polygon
                  points={pointsString}
                  fill={isSelected ? province.color : '#1F2937'}
                  stroke={isSelected ? '#FFFFFF' : `${province.color}80`}
                  strokeWidth={isSelected ? 1.2 : 0.8}
                  strokeDasharray={isSelected ? "4,4" : "2,4"}
                  opacity={isSelected ? 0.75 : 0.6}
                  style={{
                    cursor: 'pointer',
                    transition: 'fill 0.4s ease, stroke 0.4s ease, opacity 0.4s ease',
                  }}
                  onClick={() => onSelectProvince?.(province)}
                />
              </g>
            );
          })}

          {/* Capital Pin Markers */}
          {PROVINCES.map((province) => {
            const isSelected = province.id === selectedProvince.id;
            const cx = getX(province.center.longitude);
            const cy = getY(province.center.latitude);

            return (
              <g key={`pin-${province.id}`} style={{ cursor: 'pointer' }} onClick={() => onSelectProvince?.(province)}>
                {/* Pulse Ring for Selected Province */}
                {isSelected && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={12}
                    fill={province.color}
                    opacity={0.4}
                  >
                    <animate
                      attributeName="r"
                      values="6;16;6"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.6;0;0.6"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
                {/* Center Core dot */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 5 : 3.5}
                  fill={isSelected ? '#FFFFFF' : province.color}
                  stroke={isSelected ? province.color : '#111827'}
                  strokeWidth={1.5}
                  style={{
                    transition: 'r 0.3s ease, fill 0.3s ease',
                  }}
                />
              </g>
            );
          })}

          {/* User Live Location Dot (if active) */}
          {userLocation && (
            <g>
              <circle
                cx={getX(userLocation.longitude)}
                cy={getY(userLocation.latitude)}
                r={16}
                fill="#EF4444"
                opacity={0.25}
              >
                <animate
                  attributeName="r"
                  values="8;20;8"
                  dur="1.5s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle
                cx={getX(userLocation.longitude)}
                cy={getY(userLocation.latitude)}
                r={6}
                fill="#FF3B30"
                stroke="#FFFFFF"
                strokeWidth={1.5}
              />
            </g>
          )}
        </svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
    position: 'relative',
    overflow: 'hidden',
  },
  header: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  webBadge: {
    color: '#EF4444',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  mapViewport: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
    padding: 40,
    opacity: 0.04,
  },
  gridLineH: {
    height: 1,
    width: '100%',
    backgroundColor: '#FFFFFF',
  },
  gridLineV: {
    width: 1,
    height: '100%',
    backgroundColor: '#FFFFFF',
    position: 'absolute',
    top: 0,
    bottom: 0,
  },
});
