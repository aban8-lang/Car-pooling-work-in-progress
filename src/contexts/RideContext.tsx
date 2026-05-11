import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Ride, Booking, ChatMessage } from '../types';

interface RideContextType {
  currentUser: User;
  rides: Ride[];
  bookings: Booking[];
  chatHistory: Record<string, ChatMessage[]>;
  searchRides: (from: string, to: string, date: string) => Ride[];
  bookRide: (ride: Ride, seats: number) => void;
  cancelBooking: (bookingId: string) => void;
  postRide: (ride: Partial<Ride>) => void;
  sendMessage: (rideId: string, text: string) => void;
}

const RideContext = createContext<RideContextType | undefined>(undefined);

const MOCK_USER: User = {
  id: 'user-1',
  name: 'Arjun Sen',
  email: 'arjun@example.com',
  avatar: 'https://ui-avatars.com/api/?name=Arjun+Sen&background=0f172a&color=fff',
  balance: 2450,
  verified: { aadhar: true, dl: true, phone: true, email: true },
  stats: { ridesGiven: 8, ridesTaken: 4, rating: 4.8, totalKm: 1264, co2Saved: 85.2 }
};

const MOCK_DRIVERS = [
  { name: 'Karan S.', rating: 4.9, avatar: 'Karan+S', expert: true, ladiesOnly: false, type: 'Instant' as const },
  { name: 'Priya M.', rating: 5.0, avatar: 'Priya+M', expert: false, ladiesOnly: true, type: 'Premium' as const },
  { name: 'Rahul K.', rating: 4.7, avatar: 'Rahul+K', expert: true, ladiesOnly: false, type: 'Standard' as const },
  { name: 'Sneha T.', rating: 4.8, avatar: 'Sneha+T', expert: false, ladiesOnly: true, type: 'Standard' as const },
  { name: 'Amit K.', rating: 4.5, avatar: 'Amit+K', expert: false, ladiesOnly: false, type: 'Instant' as const }
];

export const RideProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USER);
  const [rides, setRides] = useState<Ride[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: 'BK-HISTORY-1',
      rideId: 'RSI-849201',
      date: '2025-04-10T10:30:00Z',
      price: 450,
      seats: 1,
      co2Saved: 12.4,
      status: 'completed'
    },
    {
      id: 'BK-HISTORY-2',
      rideId: 'RSI-849202',
      date: '2025-04-15T14:20:00Z',
      price: 550,
      seats: 2,
      co2Saved: 15.2,
      status: 'completed'
    }
  ]);
  const [chatHistory, setChatHistory] = useState<Record<string, ChatMessage[]>>({});

    useEffect(() => {
        // Generate mock rides
        const generatedRides: Ride[] = [];
        const cities = [['Mumbai', 'Pune'], ['Delhi', 'Jaipur'], ['Bangalore', 'Mysore'], ['Chennai', 'Pondicherry']];
        
        for (let i = 1; i <= 20; i++) {
            const driver = MOCK_DRIVERS[i % 5];
            const cityPair = cities[i % cities.length];
            
            generatedRides.push({
                id: `RSI-${849200 + i}`,
                driver: driver.name,
                driverId: `driver-${i % 5}`,
                avatarUrl: `https://ui-avatars.com/api/?name=${driver.avatar}&background=0f172a&color=fff`,
                rating: driver.rating,
                expert: driver.expert,
                ladiesOnly: driver.ladiesOnly,
                type: driver.type,
                from: cityPair[0],
                to: cityPair[1],
                departureTime: i % 3 === 0 ? '08:30' : (i % 3 === 1 ? '14:15' : '18:30'),
                arrivalTime: i % 3 === 0 ? '11:45' : (i % 3 === 1 ? '17:30' : '21:45'),
                date: new Date().toISOString().split('T')[0],
                price: 350 + (i * 25),
                seatsLeft: (i % 3) + 1,
                aadharVerified: i % 2 === 0,
                vehicle: { 
                    model: i % 3 === 0 ? 'Honda City' : (i % 3 === 1 ? 'Maruti Swift' : 'Hyundai Creta'), 
                    color: i % 2 === 0 ? 'Silver' : 'White', 
                    plate: `MH ${10 + i} AB ${1000 + i}` 
                },
                preferences: { music: true, smoking: false, pets: i % 4 === 0 },
                boardingPoint: i % 2 === 0 ? 'Main Station' : 'City Center',
                droppingPoint: i % 2 === 0 ? 'Corporate Park' : 'Old Town',
                stops: ['Midway Point']
            });
        }
        setRides(generatedRides);
      }, []);

  const searchRides = (from: string, to: string, date: string) => {
    return rides.filter(r => 
        (from ? r.from.toLowerCase().includes(from.toLowerCase()) : true) &&
        (to ? r.to.toLowerCase().includes(to.toLowerCase()) : true) &&
        (date ? r.date === date : true)
    );
  };

  const bookRide = (ride: Ride, seats: number) => {
    const totalPrice = ride.price * seats;
    if (currentUser.balance >= totalPrice && ride.seatsLeft >= seats) {
        const bookingId = `BK-${Math.floor(Math.random() * 1000000)}`;
        const newBooking: Booking = {
            id: bookingId,
            rideId: ride.id,
            date: new Date().toISOString(),
            price: totalPrice,
            seats: seats,
            co2Saved: 12.4,
            status: 'confirmed'
        };
        setBookings(prev => [...prev, newBooking]);
        setCurrentUser(prev => ({ ...prev, balance: prev.balance - totalPrice }));
        
        // Update ride availability
        setRides(prev => prev.map(r => 
            r.id === ride.id ? { ...r, seatsLeft: r.seatsLeft - seats } : r
        ));
        
        // Add welcome message in chat
        const initialMessage: ChatMessage = {
            id: `msg-${Date.now()}`,
            rideId: ride.id,
            sender: 'driver',
            text: `Hi! I'll be at the pickup point by 18:25. Look for a ${ride.vehicle.color} ${ride.vehicle.model}.`,
            timestamp: new Date().toISOString()
        };
        setChatHistory(prev => ({ ...prev, [ride.id]: [initialMessage] }));
    }
  };

  const cancelBooking = (bookingId: string) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (booking && booking.status !== 'cancelled') {
      setBookings(prev => prev.map(b => 
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      ));
      setCurrentUser(prev => ({ ...prev, balance: prev.balance + booking.price }));
    }
  };

  const postRide = (rideData: Partial<Ride>) => {
    const newRide: Ride = {
        id: `RSI-${Date.now()}`,
        driver: currentUser.name,
        driverId: currentUser.id,
        avatarUrl: currentUser.avatar,
        rating: 5.0,
        expert: true,
        ladiesOnly: false,
        type: 'Standard',
        from: '',
        to: '',
        departureTime: '08:00',
        arrivalTime: '11:00',
        date: new Date().toISOString().split('T')[0],
        price: 450,
        seatsLeft: 3,
        aadharVerified: true,
        vehicle: { model: 'Hybrid SUV', color: 'White', plate: 'MH 01 AB 0001' },
        preferences: { music: true, smoking: false, pets: false },
        stops: [],
        ...rideData
    } as Ride;
    setRides(prev => [newRide, ...prev]);
  };

  const sendMessage = (rideId: string, text: string) => {
    const newMessage: ChatMessage = {
        id: `msg-${Date.now()}`,
        rideId,
        sender: 'user',
        text,
        timestamp: new Date().toISOString()
    };
    setChatHistory(prev => ({
        ...prev,
        [rideId]: [...(prev[rideId] || []), newMessage]
    }));

    // Auto-reply simulation
    setTimeout(() => {
        const reply: ChatMessage = {
            id: `msg-${Date.now() + 1}`,
            rideId,
            sender: 'driver',
            text: "Sure, noted! See you at the pickup point 👍",
            timestamp: new Date().toISOString()
        };
        setChatHistory(prev => ({
            ...prev,
            [rideId]: [...(prev[rideId] || []), reply]
        }));
    }, 1500);
  };

  return (
    <RideContext.Provider value={{ currentUser, rides, bookings, chatHistory, searchRides, bookRide, cancelBooking, postRide, sendMessage }}>
      {children}
    </RideContext.Provider>
  );
};

export const useRides = () => {
  const context = useContext(RideContext);
  if (!context) throw new Error('useRides must be used within a RideProvider');
  return context;
};
