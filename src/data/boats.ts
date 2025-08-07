import { Boat } from '../types';

export const boats: Boat[] = [
  {
    id: '1',
    name: 'Speedophile Seashark',
    brand: 'Speedophile',
    price: 16000,
    image: 'https://images.pexels.com/photos/1112597/pexels-photo-1112597.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'sport',
    speed: 85,
    capacity: 2,
    description: 'Jet ski ultra-rapide parfait pour les courses et les évasions rapides.',
    inStock: true
  },
  {
    id: '2',
    name: 'Lampadati Toro',
    brand: 'Lampadati',
    price: 1280000,
    image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'luxury',
    speed: 75,
    capacity: 8,
    description: 'Yacht de luxe pour les événements VIP et les soirées privées.',
    inStock: true
  },
  {
    id: '3',
    name: 'Dinka Marquis',
    brand: 'Dinka',
    price: 413000,
    image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'luxury',
    speed: 60,
    capacity: 6,
    description: 'Bateau de plaisance élégant pour les sorties en mer.',
    inStock: false
  },
  {
    id: '4',
    name: 'Nagasaki Dinghy',
    brand: 'Nagasaki',
    price: 125000,
    image: 'https://images.pexels.com/photos/1906658/pexels-photo-1906658.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'military',
    speed: 70,
    capacity: 4,
    description: 'Embarcation militaire robuste avec blindage renforcé.',
    inStock: true
  },
  {
    id: '5',
    name: 'Shitzu Tropic',
    brand: 'Shitzu',
    price: 22000,
    image: 'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'fishing',
    speed: 45,
    capacity: 4,
    description: 'Bateau de pêche traditionnel avec tout l\'équipement nécessaire.',
    inStock: true
  },
  {
    id: '6',
    name: 'Pegassi Speeder',
    brand: 'Pegassi',
    price: 325000,
    image: 'https://images.pexels.com/photos/2049422/pexels-photo-2049422.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'sport',
    speed: 90,
    capacity: 4,
    description: 'Hors-bord de course ultra-performant pour les amateurs de vitesse.',
    inStock: true
  }
];