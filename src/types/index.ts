export interface User {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
}

export interface Boat {
  id: string;
  name: string;
  brand: string;
  price: number;
  image: string;
  category: 'sport' | 'luxury' | 'fishing' | 'military';
  speed: number;
  capacity: number;
  description: string;
  inStock: boolean;
}

export interface Application {
  id: string;
  userId: string;
  username: string;
  position: string;
  experience: string;
  motivation: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}