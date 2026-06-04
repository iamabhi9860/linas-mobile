export interface Province {
  id: string;
  name: string;
  nepaliName: string;
  capital: string;
  description: string;
  areaKm2: string;
  population: string;
  color: string; // Thematic accent color for the province
  center: {
    latitude: number;
    longitude: number;
    latitudeDelta: number;
    longitudeDelta: number;
  };
  polygon: Array<{ latitude: number; longitude: number }>;
}

export const PROVINCES: Province[] = [
  {
    id: 'koshi',
    name: 'Koshi Province',
    nepaliName: 'कोशी प्रदेश',
    capital: 'Biratnagar',
    description: 'Home to Mount Everest, the tallest peak in the world, Koshi Province features diverse geography ranging from tropical plains to high Himalayan peaks. It has rich agricultural land and major rivers.',
    areaKm2: '25,905',
    population: '4.96 Million',
    color: '#3B82F6', // Blue
    center: {
      latitude: 27.35,
      longitude: 87.4,
      latitudeDelta: 2.2,
      longitudeDelta: 2.2,
    },
    polygon: [
      { latitude: 27.9, longitude: 86.3 },
      { latitude: 28.15, longitude: 86.8 },
      { latitude: 28.0, longitude: 87.5 },
      { latitude: 27.9, longitude: 88.2 },
      { latitude: 27.3, longitude: 88.1 },
      { latitude: 26.3, longitude: 88.2 },
      { latitude: 26.3, longitude: 87.0 },
      { latitude: 26.8, longitude: 86.3 },
      { latitude: 27.2, longitude: 86.2 },
    ],
  },
  {
    id: 'madhesh',
    name: 'Madhesh Province',
    nepaliName: 'मधेश प्रदेश',
    capital: 'Janakpur',
    description: 'Located in the flat Terai plains, Madhesh is the smallest province by area but the most densely populated. It is famous for the Janaki Temple and acts as a cultural and agricultural powerhouse.',
    areaKm2: '9,661',
    population: '6.12 Million',
    color: '#EF4444', // Red
    center: {
      latitude: 26.85,
      longitude: 85.6,
      latitudeDelta: 1.2,
      longitudeDelta: 2.5,
    },
    polygon: [
      { latitude: 27.2, longitude: 84.4 },
      { latitude: 27.2, longitude: 84.9 },
      { latitude: 27.1, longitude: 85.3 },
      { latitude: 27.3, longitude: 85.8 },
      { latitude: 26.9, longitude: 86.3 },
      { latitude: 26.9, longitude: 87.0 },
      { latitude: 26.3, longitude: 87.0 },
      { latitude: 26.4, longitude: 86.0 },
      { latitude: 26.6, longitude: 84.8 },
      { latitude: 27.1, longitude: 84.4 },
    ],
  },
  {
    id: 'bagmati',
    name: 'Bagmati Province',
    nepaliName: 'बागमती प्रदेश',
    capital: 'Hetauda',
    description: 'Bagmati Province surrounds the Kathmandu Valley, the political and economic heart of Nepal. It contains Kathmandu (the capital city), high hills, national parks, and rich historical heritage.',
    areaKm2: '20,300',
    population: '6.11 Million',
    color: '#8B5CF6', // Purple
    center: {
      latitude: 27.8,
      longitude: 85.3,
      latitudeDelta: 1.8,
      longitudeDelta: 2.2,
    },
    polygon: [
      { latitude: 28.3, longitude: 85.0 },
      { latitude: 28.3, longitude: 85.7 },
      { latitude: 27.9, longitude: 86.3 },
      { latitude: 27.2, longitude: 86.2 },
      { latitude: 26.8, longitude: 86.3 },
      { latitude: 26.9, longitude: 86.0 },
      { latitude: 27.3, longitude: 85.8 },
      { latitude: 27.1, longitude: 85.3 },
      { latitude: 27.2, longitude: 84.9 },
      { latitude: 27.5, longitude: 84.6 },
      { latitude: 27.7, longitude: 84.6 },
      { latitude: 28.0, longitude: 84.8 },
    ],
  },
  {
    id: 'gandaki',
    name: 'Gandaki Province',
    nepaliName: 'गण्डकी प्रदेश',
    capital: 'Pokhara',
    description: 'Renowned for its breathtaking tourism hubs, Gandaki is home to Pokhara, the Annapurna mountain range, and Phewa Lake. It is rich in alpine flora, deep valleys, and rivers.',
    areaKm2: '21,504',
    population: '2.47 Million',
    color: '#10B981', // Green
    center: {
      latitude: 28.45,
      longitude: 84.0,
      latitudeDelta: 2.2,
      longitudeDelta: 2.2,
    },
    polygon: [
      { latitude: 29.3, longitude: 83.8 },
      { latitude: 29.2, longitude: 84.4 },
      { latitude: 28.7, longitude: 84.9 },
      { latitude: 28.3, longitude: 85.0 },
      { latitude: 28.0, longitude: 84.8 },
      { latitude: 27.7, longitude: 84.6 },
      { latitude: 27.5, longitude: 84.3 },
      { latitude: 27.5, longitude: 83.8 },
      { latitude: 27.8, longitude: 83.7 },
      { latitude: 28.1, longitude: 83.1 },
      { latitude: 28.4, longitude: 82.8 },
      { latitude: 28.6, longitude: 83.1 },
      { latitude: 28.9, longitude: 83.1 },
    ],
  },
  {
    id: 'lumbini',
    name: 'Lumbini Province',
    nepaliName: 'लुम्बिनी प्रदेश',
    capital: 'Deukhuri',
    description: 'Lumbini Province is the birthplace of Gautama Buddha, making it a world-renowned spiritual and archaeological center. It spans fertile plains, scenic valleys, and hills.',
    areaKm2: '22,288',
    population: '5.12 Million',
    color: '#F59E0B', // Amber
    center: {
      latitude: 28.0,
      longitude: 82.3,
      latitudeDelta: 2.0,
      longitudeDelta: 2.5,
    },
    polygon: [
      { latitude: 28.6, longitude: 83.1 },
      { latitude: 28.1, longitude: 83.1 },
      { latitude: 27.8, longitude: 83.7 },
      { latitude: 27.5, longitude: 83.8 },
      { latitude: 27.5, longitude: 84.3 },
      { latitude: 27.2, longitude: 84.4 },
      { latitude: 27.1, longitude: 84.1 },
      { latitude: 27.4, longitude: 83.0 },
      { latitude: 27.6, longitude: 81.3 },
      { latitude: 28.2, longitude: 81.2 },
      { latitude: 28.2, longitude: 81.6 },
      { latitude: 27.8, longitude: 82.2 },
      { latitude: 28.2, longitude: 82.6 },
    ],
  },
  {
    id: 'karnali',
    name: 'Karnali Province',
    nepaliName: 'कर्णाली प्रदेश',
    capital: 'Birendranagar',
    description: 'The largest province by area but least populated, Karnali is known for its rugged mountains, pristine Rara Lake, and wild Karnali River. It holds deep historical and linguistic roots.',
    areaKm2: '27,984',
    population: '1.69 Million',
    color: '#06B6D4', // Cyan
    center: {
      latitude: 29.3,
      longitude: 82.2,
      latitudeDelta: 2.2,
      longitudeDelta: 2.2,
    },
    polygon: [
      { latitude: 30.1, longitude: 81.5 },
      { latitude: 30.5, longitude: 82.2 },
      { latitude: 29.8, longitude: 83.4 },
      { latitude: 29.3, longitude: 83.8 },
      { latitude: 28.9, longitude: 83.1 },
      { latitude: 28.4, longitude: 82.8 },
      { latitude: 28.2, longitude: 82.6 },
      { latitude: 27.8, longitude: 82.2 },
      { latitude: 28.2, longitude: 81.6 },
      { latitude: 28.2, longitude: 81.2 },
      { latitude: 28.8, longitude: 81.1 },
      { latitude: 29.1, longitude: 81.7 },
    ],
  },
  {
    id: 'sudurpashchim',
    name: 'Sudurpashchim Province',
    nepaliName: 'सुदूरपश्चिम प्रदेश',
    capital: 'Godawari',
    description: 'Situated at the far western edge of Nepal, Sudurpashchim blends rich biodiversity, cultural traditions like Deuda dance, and beautiful landscapes including Khaptad National Park and Suklaphanta Wildlife Reserve.',
    areaKm2: '19,539',
    population: '2.71 Million',
    color: '#EC4899', // Pink
    center: {
      latitude: 29.3,
      longitude: 80.7,
      latitudeDelta: 1.8,
      longitudeDelta: 1.8,
    },
    polygon: [
      { latitude: 30.1, longitude: 81.0 },
      { latitude: 30.1, longitude: 81.5 },
      { latitude: 29.1, longitude: 81.7 },
      { latitude: 28.8, longitude: 81.1 },
      { latitude: 28.2, longitude: 81.2 },
      { latitude: 28.6, longitude: 80.1 },
      { latitude: 29.3, longitude: 80.0 },
      { latitude: 29.8, longitude: 80.3 },
    ],
  },
];

// Ray-casting point-in-polygon algorithm to detect if a point lies within a polygon
export function isPointInPolygon(
  point: { latitude: number; longitude: number },
  polygon: Array<{ latitude: number; longitude: number }>
): boolean {
  const x = point.longitude;
  const y = point.latitude;
  let inside = false;

  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].longitude;
    const yi = polygon[i].latitude;
    const xj = polygon[j].longitude;
    const yj = polygon[j].latitude;

    const intersect =
      yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
    if (intersect) {
      inside = !inside;
    }
  }

  return inside;
}

/**
 * Find the province matching the coordinate.
 * Falls back to finding the closest province center if the coordinate doesn't fall exactly within any simplified polygon.
 */
export function getProvinceForCoordinate(latitude: number, longitude: number): Province {
  const point = { latitude, longitude };

  // 1. Try exact polygon intersection
  for (const province of PROVINCES) {
    if (isPointInPolygon(point, province.polygon)) {
      return province;
    }
  }

  // 2. Fallback: Distance-based calculation to the nearest province center
  let closestProvince = PROVINCES[2]; // Default to Bagmati (index 2)
  let minDistance = Infinity;

  for (const province of PROVINCES) {
    const dist = Math.sqrt(
      Math.pow(latitude - province.center.latitude, 2) +
        Math.pow(longitude - province.center.longitude, 2)
    );
    if (dist < minDistance) {
      minDistance = dist;
      closestProvince = province;
    }
  }

  return closestProvince;
}
