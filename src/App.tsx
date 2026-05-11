import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { RideProvider } from './contexts/RideContext';
import Home from './pages/Home';
import SearchResults from './pages/SearchResults';
import RideDetails from './pages/RideDetails';
import PostRide from './pages/PostRide';
import Profile from './pages/Profile';
import Wallet from './pages/Wallet';
import BookingConfirmed from './pages/BookingConfirmed';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';
import { useLocation } from 'react-router-dom';

import { motion, AnimatePresence } from 'motion/react';

const AppContent = () => {
  const location = useLocation();
  const isSearchOrDetails = location.pathname.includes('/search') || location.pathname.includes('/ride/');

  return (
    <div className="flex flex-col min-h-screen bg-white font-sans selection:bg-black selection:text-white">
      {!isSearchOrDetails && <Navbar />}
      <main className="flex-1 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full h-full"
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<SearchResults />} />
              <Route path="/ride/:id" element={<RideDetails />} />
              <Route path="/post-ride" element={<PostRide />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/wallet" element={<Wallet />} />
              <Route path="/confirmed/:id" element={<BookingConfirmed />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      {!isSearchOrDetails && <Footer />}
      <BottomNav />
    </div>
  );
};

export default function App() {
  return (
    <RideProvider>
      <Router>
        <AppContent />
      </Router>
    </RideProvider>
  );
}

