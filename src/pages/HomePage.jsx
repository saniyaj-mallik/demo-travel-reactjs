import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { destinations } from '../data/destinations';
import { packages } from '../data/packages';
import { testimonials } from '../data/testimonials';

const HomePage = () => {
  const [email, setEmail] = useState('');
  const [subscribeMessage, setSubscribeMessage] = useState('');

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
    viewport: { once: true, amount: 0.3 },
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    viewport: { once: true, amount: 0.3 },
  };

  const staggerItem = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const scaleHover = {
    whileHover: { scale: 1.05 },
    transition: { duration: 0.3 },
  };

  // Get first 6 destinations and first 3 packages
  const featuredDestinations = destinations.slice(0, 6);
  const featuredPackages = packages.slice(0, 3);
  const featuredTestimonials = testimonials.slice(0, 3);

  // Handle newsletter subscription
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribeMessage('Thank you for subscribing! Check your email for exclusive deals.');
      setEmail('');
      setTimeout(() => setSubscribeMessage(''), 4000);
    }
  };

  // Star rating component
  const StarRating = ({ rating }) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white overflow-x-hidden">
      {/* ============ HERO SECTION ============ */}
      <section
        className="relative h-screen w-full bg-cover bg-center flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1920&q=80')`,
        }}
      >
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/60"></div>

        {/* Hero content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <h1
            className="font-poppins text-6xl md:text-7xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Discover Your Next Adventure
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-10 leading-relaxed">
            Explore breathtaking destinations around the world with curated travel experiences
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col md:flex-row gap-6 justify-center mb-20">
            <Link
              to="/destinations"
              className="px-8 py-4 bg-[#FF6B35] text-white font-semibold rounded-lg hover:bg-opacity-90 transition-all duration-300 text-lg"
            >
              Explore Destinations
            </Link>
            <Link
              to="/packages"
              className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-black transition-all duration-300 text-lg"
            >
              View Packages
            </Link>
          </div>
        </motion.div>

        {/* Animated stats row at bottom of hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/80 to-transparent pt-12 pb-8"
        >
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { stat: '500+', label: 'Destinations' },
              { stat: '10K+', label: 'Happy Travelers' },
              { stat: '15+', label: 'Years Experience' },
              { stat: '24/7', label: 'Support' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
              >
                <p className="text-2xl md:text-3xl font-bold text-[#16C79A]">{item.stat}</p>
                <p className="text-white text-sm md:text-base mt-1">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ============ POPULAR DESTINATIONS SECTION ============ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mb-4">
              Popular Destinations
            </h2>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto">
              Explore our handpicked selection of breathtaking destinations that capture the essence of global beauty
            </p>
          </motion.div>

          {/* Destination cards grid */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          >
            {featuredDestinations.map((destination) => (
              <motion.div
                key={destination.id}
                variants={staggerItem}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer group"
              >
                {/* Image with gradient overlay */}
                <div className="relative h-64 overflow-hidden bg-gray-300">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Gradient overlay from bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 group-hover:opacity-80 transition-opacity"></div>

                  {/* Price badge */}
                  <div className="absolute top-4 right-4 bg-[#FF6B35] text-white px-4 py-2 rounded-full font-semibold">
                    ${destination.price}
                  </div>

                  {/* Destination info overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-1">{destination.name}</h3>
                    <p className="text-sm opacity-90">{destination.country}</p>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-6 bg-white">
                  <div className="flex items-center justify-between">
                    <StarRating rating={destination.rating} />
                    <span className="text-sm text-[#6B7280] font-semibold">{destination.rating}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* View All button */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link
              to="/destinations"
              className="inline-block px-8 py-3 border-2 border-[#FF6B35] text-[#FF6B35] font-semibold rounded-lg hover:bg-[#FF6B35] hover:text-white transition-all duration-300"
            >
              View All Destinations
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ============ FEATURED PACKAGES SECTION ============ */}
      <section className="py-20 px-6 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mb-4">
              Featured Tour Packages
            </h2>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto">
              Curated packages designed for unforgettable experiences with comfortable accommodations and expert guides
            </p>
          </motion.div>

          {/* Package cards grid */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredPackages.map((pkg) => (
              <motion.div
                key={pkg.id}
                variants={staggerItem}
                className="rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white"
              >
                {/* Orange accent line */}
                <div className="h-1 bg-[#FF6B35]"></div>

                {/* Image */}
                <div className="relative h-56 overflow-hidden bg-gray-300">
                  <img
                    src={pkg.image}
                    alt={pkg.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-[#1A1A2E] mb-3">{pkg.name}</h3>
                  <p className="text-[#6B7280] text-sm mb-6 leading-relaxed">{pkg.description}</p>

                  {/* Duration and group size */}
                  <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200">
                    <div>
                      <p className="text-xs font-semibold text-[#FF6B35] uppercase">Duration</p>
                      <p className="text-[#1A1A2E] font-semibold">{pkg.duration}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#FF6B35] uppercase">Group Size</p>
                      <p className="text-[#1A1A2E] font-semibold">{pkg.groupSize}</p>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-[#1A1A2E] uppercase mb-3">Highlights</p>
                    <div className="flex flex-wrap gap-2">
                      {pkg.highlights.slice(0, 3).map((highlight, idx) => (
                        <span
                          key={idx}
                          className="inline-block px-3 py-1 bg-[#16C79A]/20 text-[#16C79A] text-xs font-semibold rounded-full"
                        >
                          {highlight.split(' ').slice(0, 2).join(' ')}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Price and button */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#6B7280] uppercase">Price from</p>
                      <p className="text-3xl font-bold text-[#FF6B35]">${pkg.price}</p>
                    </div>
                    <Link
                      to={`/package/${pkg.id}`}
                      className="px-6 py-3 bg-[#FF6B35] text-white font-semibold rounded-lg hover:bg-opacity-90 transition-all duration-300"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US SECTION ============ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#1A1A2E] mb-4">
              Why Travel With Us
            </h2>
            <p className="text-xl text-[#6B7280] max-w-2xl mx-auto">
              Discover what makes Wanderlust Travel your perfect travel companion
            </p>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                icon: '🧭',
                title: 'Expert Guides',
                description: 'Our experienced and knowledgeable guides ensure you explore every destination like a true local.',
              },
              {
                icon: '💰',
                title: 'Best Prices',
                description: 'We offer competitive pricing without compromising on quality. Get the best value for your money.',
              },
              {
                icon: '📅',
                title: 'Flexible Booking',
                description: 'Easy booking process with flexible payment options and customizable itineraries to suit your needs.',
              },
              {
                icon: '📞',
                title: '24/7 Support',
                description: 'Round-the-clock customer support to assist you before, during, and after your journey.',
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                variants={staggerItem}
                className="text-center p-8 rounded-xl bg-[#F8F9FA] hover:shadow-xl transition-shadow duration-300"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-[#1A1A2E] mb-3">{feature.title}</h3>
                <p className="text-[#6B7280] leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ TESTIMONIALS SECTION ============ */}
      <section className="py-20 px-6 bg-[#1A1A2E]">
        <div className="max-w-7xl mx-auto">
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What Our Travelers Say
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Real experiences from real travelers who discovered their next adventure with us
            </p>
          </motion.div>

          {/* Testimonial cards */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredTestimonials.map((testimonial, idx) => (
              <motion.div
                key={testimonial.id}
                variants={{
                  initial: { opacity: 0, x: idx % 2 === 0 ? -40 : 40 },
                  whileInView: { opacity: 1, x: 0 },
                  transition: { duration: 0.6 },
                }}
                className="bg-white/10 backdrop-blur-md p-8 rounded-xl border border-white/20 hover:border-[#16C79A]/50 transition-all duration-300"
              >
                {/* Quote text */}
                <p className="text-white text-base leading-relaxed mb-6 italic">
                  "{testimonial.text}"
                </p>

                {/* Rating */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={i < testimonial.rating ? 'text-[#16C79A] text-lg' : 'text-gray-400 text-lg'}
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* Traveler info */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full border-2 border-[#16C79A]"
                  />
                  <div>
                    <h4 className="text-white font-bold">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                    <p className="text-[#16C79A] text-xs font-semibold mt-1">Visited {testimonial.destination}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ NEWSLETTER CTA SECTION ============ */}
      <section className="py-20 px-6 bg-gradient-to-r from-[#FF6B35] to-orange-500">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Get Travel Inspiration
            </h2>
            <p className="text-lg text-white/90 mb-10">
              Subscribe to our newsletter for exclusive deals and travel tips delivered straight to your inbox
            </p>

            {/* Newsletter form */}
            <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-4 mb-6">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-6 py-4 bg-white rounded-lg text-[#1A1A2E] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FF6B35] transition-all duration-300"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-white text-[#FF6B35] font-bold rounded-lg hover:bg-gray-100 transition-all duration-300 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>

            {/* Success message */}
            {subscribeMessage && (
              <motion.p
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-white text-sm font-semibold"
              >
                {subscribeMessage}
              </motion.p>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
