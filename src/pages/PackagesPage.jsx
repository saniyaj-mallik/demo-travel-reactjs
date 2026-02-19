import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Users, Clock } from 'lucide-react';

const PackagesPage = () => {
  // Mock data - replace with import from '../data/packages.js'
  const packages = [
    {
      id: 1,
      name: 'Tokyo Adventure',
      price: 1299,
      duration: '7 Days',
      groupSize: '2-8 People',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9f1?w=500&h=300&fit=crop',
      highlights: ['Temple Tours', 'Street Food', 'Nightlife', 'Shrine Visits'],
      description: 'Experience the perfect blend of ancient traditions and modern technology in Japan\'s vibrant capital.'
    },
    {
      id: 2,
      name: 'Paris Romance',
      price: 1499,
      duration: '5 Days',
      groupSize: '2-6 People',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&h=300&fit=crop',
      highlights: ['Eiffel Tower', 'Louvre', 'River Cruise', 'Dining'],
      description: 'Discover the elegance and charm of the City of Light with exclusive experiences and fine dining.'
    },
    {
      id: 3,
      name: 'Bali Bliss',
      price: 899,
      duration: '6 Days',
      groupSize: '2-10 People',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1569163139394-de4798aa62b3?w=500&h=300&fit=crop',
      highlights: ['Beach Relaxation', 'Temple Tours', 'Yoga', 'Spa'],
      description: 'Unwind in tropical paradise with pristine beaches, ancient temples, and world-class wellness retreats.'
    },
    {
      id: 4,
      name: 'Safari Kenya',
      price: 2099,
      duration: '8 Days',
      groupSize: '4-12 People',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&h=300&fit=crop',
      highlights: ['Wildlife', 'Game Drives', 'Bush Camps', 'Photography'],
      description: 'Witness the majesty of African wildlife in their natural habitat with expert guides and luxury lodges.'
    },
    {
      id: 5,
      name: 'New York Explorer',
      price: 1199,
      duration: '4 Days',
      groupSize: '2-8 People',
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=500&h=300&fit=crop',
      highlights: ['Broadway', 'Museums', 'Shopping', 'Rooftop Bars'],
      description: 'Experience the energy and excitement of the city that never sleeps with Broadway shows and iconic landmarks.'
    },
    {
      id: 6,
      name: 'Swiss Alps',
      price: 1599,
      duration: '6 Days',
      groupSize: '2-6 People',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop',
      highlights: ['Mountain Views', 'Hiking', 'Alpine Villages', 'Cheese Tasting'],
      description: 'Immerse yourself in breathtaking mountain scenery with charming villages and world-renowned alpine experiences.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <motion.div
        className="h-64 md:h-80 bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&h=500&fit=crop)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <motion.div
          className="relative text-center text-white"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tour Packages</h1>
          <p className="text-lg md:text-xl text-gray-200">Choose your next adventure</p>
        </motion.div>
      </motion.div>

      {/* Packages Grid */}
      <motion.div
        className="max-w-7xl mx-auto px-4 py-16"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              variants={itemVariants}
              whileHover={{ y: -8 }}
            >
              {/* Package Image */}
              <div className="relative h-48 overflow-hidden bg-gray-200">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-white bg-opacity-90 rounded-full px-3 py-1 flex items-center gap-1">
                  <Star size={16} className="text-yellow-400" fill="#FCD34D" />
                  <span className="text-sm font-semibold text-gray-800">{pkg.rating}</span>
                </div>
              </div>

              {/* Package Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{pkg.name}</h3>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-3xl font-bold text-orange-600">${pkg.price}</span>
                  <span className="text-gray-600 ml-2">per person</span>
                </div>

                {/* Details */}
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-700">
                  <div className="flex items-center gap-1">
                    <Clock size={16} className="text-orange-600" />
                    {pkg.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={16} className="text-orange-600" />
                    {pkg.groupSize}
                  </div>
                </div>

                {/* Highlights */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {pkg.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="bg-teal-100 text-teal-700 text-xs font-semibold px-3 py-1 rounded-full"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-6 line-clamp-2">{pkg.description}</p>

                {/* CTA Button */}
                <button className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg transition-colors duration-200">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Alternating Section */}
      <motion.div
        className="bg-gradient-to-r from-gray-50 to-blue-50 py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Need a Custom Package?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Can't find the perfect package? We'll create a personalized itinerary tailored to your preferences and budget.
          </p>
          <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-lg transition-colors duration-200 text-lg">
            Contact Us
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default PackagesPage;
