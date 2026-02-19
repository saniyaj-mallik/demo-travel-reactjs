import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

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
    <footer className="bg-[#1A1A2E] text-white pt-16 pb-6">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12"
        >
          {/* Company Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-3xl">✈</span>
              <h3 className="font-poppins font-bold text-xl">Wanderlust</h3>
            </div>
            <p className="font-inter text-gray-400 text-sm leading-relaxed">
              Discover the world's most beautiful destinations with Wanderlust Travel.
              Your journey to unforgettable adventures starts here.
            </p>
            <div className="flex space-x-4 mt-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#FF6B35] hover:bg-[#16C79A] flex items-center justify-center transition-colors duration-300"
                title="Facebook"
              >
                <span className="text-lg">f</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#FF6B35] hover:bg-[#16C79A] flex items-center justify-center transition-colors duration-300"
                title="Twitter"
              >
                <span className="text-lg">𝕏</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#FF6B35] hover:bg-[#16C79A] flex items-center justify-center transition-colors duration-300"
                title="Instagram"
              >
                <span className="text-lg">📷</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#FF6B35] hover:bg-[#16C79A] flex items-center justify-center transition-colors duration-300"
                title="YouTube"
              >
                <span className="text-lg">▶</span>
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-poppins font-bold text-lg">Quick Links</h4>
            <ul className="font-inter text-gray-400 text-sm space-y-2">
              <li>
                <Link to="/" className="hover:text-[#FF6B35] transition-colors duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/destinations" className="hover:text-[#FF6B35] transition-colors duration-300">
                  Destinations
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-[#FF6B35] transition-colors duration-300">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FF6B35] transition-colors duration-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#FF6B35] transition-colors duration-300">
                  Travel Blog
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-poppins font-bold text-lg">Services</h4>
            <ul className="font-inter text-gray-400 text-sm space-y-2">
              <li>
                <a href="#" className="hover:text-[#FF6B35] transition-colors duration-300">
                  Flight Booking
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FF6B35] transition-colors duration-300">
                  Hotel Reservations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FF6B35] transition-colors duration-300">
                  Tour Guides
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FF6B35] transition-colors duration-300">
                  Visa Assistance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-[#FF6B35] transition-colors duration-300">
                  Travel Insurance
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact & Newsletter */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h4 className="font-poppins font-bold text-lg">Contact & Newsletter</h4>
            <ul className="font-inter text-gray-400 text-sm space-y-2 mb-4">
              <li>📧 info@wanderlust.com</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>📍 123 Travel Street, Adventure City, AC 12345</li>
            </ul>
            <div className="space-y-2">
              <p className="font-inter text-sm text-gray-300">Subscribe to our newsletter</p>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="px-3 py-2 bg-white/10 border border-gray-600 rounded-lg font-inter text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#FF6B35] transition-colors duration-300"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-[#FF6B35] to-[#FF8555] text-white font-inter font-semibold rounded-lg hover:shadow-lg transition-all duration-300"
                >
                  {subscribed ? '✓ Subscribed' : 'Subscribe'}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8" />

        {/* Bottom Bar */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 font-inter text-sm text-gray-400"
        >
          <p>&copy; 2024 Wanderlust Travel. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-[#FF6B35] transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#FF6B35] transition-colors duration-300">
              Terms of Service
            </a>
            <a href="#" className="hover:text-[#FF6B35] transition-colors duration-300">
              Cookie Policy
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
