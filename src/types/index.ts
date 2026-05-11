export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  balance: number;
  verified: {
    aadhar: boolean;
    dl: boolean;
    phone: boolean;
    email: boolean;
  };
  stats: {
    ridesGiven: number;
    ridesTaken: number;
    rating: number;
    totalKm: number;
    co2Saved: number;
  };
}

export interface Ride {
  id: string;
  driver: string;
  driverId: string;
  avatarUrl: string;
  rating: number;
  expert: boolean;
  ladiesOnly: boolean;
  type: 'Instant' | 'Premium' | 'Standard';
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  date: string;
  price: number;
  seatsLeft: number;
  aadharVerified: boolean;
  vehicle: {
    model: string;
    color: string;
    plate: string;
  };
  preferences: {
    music: boolean;
    smoking: boolean;
    pets: boolean;
  };
  boardingPoint?: string;
  droppingPoint?: string;
  stops: string[];
}

export interface Booking {
  id: string;
  rideId: string;
  date: string;
  price: number;
  seats: number;
  co2Saved: number;
  status: 'confirmed' | 'completed' | 'cancelled';
}

export interface ChatMessage {
  id: string;
  rideId: string;
  sender: 'user' | 'driver';
  text: string;
  timestamp: string;
}
