import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { destinations } from '../data/destinations';
import {
  setSearchQuery,
  setSelectedCategory,
  resetFilters,
} from '../store/slices/destinationsSlice';
import { Search, MapPin, Star, Clock, ChevronRight } from 'lucide-react';

const DestinationsPage = () => {
  const dispatch = useDispatch();
  const [localSearchInput, setLocalSearchInput] = useState('');

  const { searchQuery, selectedCategory, filteredDestinations } = useSelector(
    (state) => state.destinations
  );

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'beach', label: 'Beach' },
    { id: 'mountain', label: 'Mountain' },
    { id: 'city', label: 'City' },
    { id: 'cultural', label: 'Cultural' },
  ];

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setLocalSearchInput(value);
    dispatch(setSearchQuery(value));
  };

  const handleCategoryClick = (categoryId) => {
    dispatch(setSelectedCategory(categoryId));
  };

  const handleResetFilters = () => {
    setLocalSearchInput('');
    dispatch(resetFilters());
  };

  // Animation variants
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

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const heroVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <motion.div
        className="relative h-64 md:h-80 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80')`,
        }}
        initial="hidden"
        animate="visible"
        variants={heroVariants}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Content */}
        <div className="relative h-full flex flex-col justify-center items-center text-center text-white px-4">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Explore Destinations
          </motion.h1>

          {/* Breadcrumb */}
          <motion.div
            className="flex items-center justify-center gap-2 text-sm md:text-base"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <ChevronRight size={16} />
            <span className="font-semibold">Destinations</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Filter Bar */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {/* Search Input */}
          <div className="mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search destinations, countries, or experiences..."
                value={localSearchInput}
                onChange={handleSearchChange}
                className="w-full px-5 py-3 md:py-4 pl-12 text-sm md:text-base border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[#FF6B35] transition-colors"
              />
              <Search
                size={20}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-3 items-center">
            <span className="text-sm font-semibold text-gray-600 hidden sm:inline">
              Filter by:
            </span>
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`px-4 md:px-6 py-2 md:py-3 rounded-full font-medium transition-all duration-300 text-sm md:text-base whitespace-nowrap ${
                  selectedCategory === category.id
                    ? 'bg-[#FF6B35] text-white shadow-lg'
                    : 'border-2 border-gray-300 text-gray-700 hover:border-[#FF6B35]'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.label}
              </motion.button>
            ))}

            {/* Reset Button - Shows only if filters are active */}
            {(localSearchInput || selectedCategory !== 'all') && (
              <motion.button
                onClick={handleResetFilters}
                className="px-3 md:px-4 py-2 md:py-3 text-xs md:text-sm text-[#FF6B35] hover:text-[#E85A28] font-medium underline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Clear Filters
              </motion.button>
            )}
          </div>
        </motion.div>

        {/* Destinations Grid */}
        {filteredDestinations.length > 0 ? (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {filteredDestinations.map((destination) => (
              <motion.div
                key={destination.id}
                variants={cardVariants}
                className="group relative h-96 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                {/* Card Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-70 group-hover:opacity-85 transition-opacity duration-300"></div>

                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-[#FF6B35] text-white px-3 md:px-4 py-1 md:py-2 rounded-full text-sm md:text-base font-bold z-10">
                  ${destination.price}
                </div>

                {/* Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 text-white">
                  {/* Title and Country */}
                  <div className="mb-3">
                    <h3 className="text-xl md:text-2xl font-bold mb-1">
                      {destination.name}
                    </h3>
                    <div className="flex items-center gap-1 text-gray-200 text-sm">
                      <MapPin size={16} />
                      <span>{destination.country}</span>
                    </div>
                  </div>

                  {/* Rating and Duration */}
                  <div className="flex items-center gap-4 mb-3 text-sm md:text-base">
                    <div className="flex items-center gap-1">
                      <Star size={16} fill="currentColor" className="text-yellow-400" />
                      <span className="font-semibold">{destination.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} />
                      <span>{destination.duration}</span>
                    </div>
                  </div>

                  {/* Short Description */}
                  <p className="text-gray-100 text-xs md:text-sm line-clamp-2 mb-4">
                    {destination.description}
                  </p>

                  {/* Learn More Button - Hover Overlay */}
                  <motion.div
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ y: 10 }}
                    whileHover={{ y: 0 }}
                  >
                    <Link
                      to={`/destinations/${destination.id}`}
                      className="inline-block w-full bg-[#FF6B35] hover:bg-[#E85A28] text-white font-bold py-2 md:py-3 px-4 md:px-6 rounded-lg text-center transition-colors duration-300 text-sm md:text-base"
                    >
                      Learn More
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            className="text-center py-16 md:py-24 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <MapPin size={48} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-700 mb-2">
              No Destinations Found
            </h2>
            <p className="text-gray-500 text-base md:text-lg mb-6">
              Try adjusting your search filters or exploring other categories
            </p>
            <motion.button
              onClick={handleResetFilters}
              className="bg-[#FF6B35] hover:bg-[#E85A28] text-white font-bold py-2 md:py-3 px-6 md:px-8 rounded-lg transition-colors duration-300 text-sm md:text-base"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Reset Filters
            </motion.button>
          </motion.div>
        )}

        {/* CTA Banner */}
        <motion.div
          className="bg-gradient-to-r from-[#1A1A2E] to-[#16C79A] rounded-lg p-8 md:p-12 text-white text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4">
            Can't find what you're looking for?
          </h2>
          <p className="text-base md:text-lg mb-6 md:mb-8 text-gray-100">
            Contact us for custom travel packages tailored to your dreams and
            preferences
          </p>
          <Link
            to="/contact"
            className="inline-block bg-[#FF6B35] hover:bg-[#E85A28] text-white font-bold py-3 md:py-4 px-8 md:px-10 rounded-lg transition-colors duration-300 text-base md:text-lg shadow-lg hover:shadow-xl"
          >
            Contact Us Today
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default DestinationsPage;
