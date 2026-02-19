import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';

const BlogPage = () => {
  // Mock blog data - replace with import from '../data/blogPosts.js'
  const blogPosts = [
    {
      id: 1,
      title: 'Hidden Gems of Southeast Asia: Beyond the Tourist Trail',
      excerpt: 'Discover lesser-known destinations in Southeast Asia that offer authentic experiences away from crowded tourist hotspots.',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=300&fit=crop',
      category: 'Destinations',
      author: 'Sarah Chen',
      date: 'Feb 15, 2024',
      readTime: '8 min read',
      content: 'Full article content here...',
    },
    {
      id: 2,
      title: 'Sustainable Travel: How to Explore Responsibly',
      excerpt: 'Learn practical tips for eco-friendly travel that reduces your carbon footprint while supporting local communities.',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=500&h=300&fit=crop',
      category: 'Sustainability',
      author: 'Marcus Green',
      date: 'Feb 12, 2024',
      readTime: '10 min read',
      content: 'Full article content here...',
    },
    {
      id: 3,
      title: 'Budget Travel Hacks: Travel More for Less',
      excerpt: 'Master these insider tips to stretch your travel budget further without compromising on experiences.',
      image: 'https://images.unsplash.com/photo-1488748807830-63789f68bb65?w=500&h=300&fit=crop',
      category: 'Travel Tips',
      author: 'Emma Davis',
      date: 'Feb 10, 2024',
      readTime: '7 min read',
      content: 'Full article content here...',
    },
    {
      id: 4,
      title: 'Cultural Immersion in Japan: Beyond Tokyo',
      excerpt: 'Experience authentic Japanese culture through rural villages, traditional crafts, and local festivals.',
      image: 'https://images.unsplash.com/photo-1540959375944-7049f642e9f1?w=500&h=300&fit=crop',
      category: 'Culture',
      author: 'Kenji Nakamura',
      date: 'Feb 8, 2024',
      readTime: '9 min read',
      content: 'Full article content here...',
    },
    {
      id: 5,
      title: 'Adventure Awaits: Trekking in the Himalayas',
      excerpt: 'A comprehensive guide to planning your Himalayan trekking adventure with expert advice on preparation.',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop',
      category: 'Adventure',
      author: 'James Wilson',
      date: 'Feb 6, 2024',
      readTime: '11 min read',
      content: 'Full article content here...',
    },
    {
      id: 6,
      title: 'Culinary Journey: Food Tours Around the World',
      excerpt: 'Explore global cuisines through food tours that connect you with local chefs and traditional cooking methods.',
      image: 'https://images.unsplash.com/photo-1488374711598-c3c2e3b77d45?w=500&h=300&fit=crop',
      category: 'Food & Culture',
      author: 'Sophie Martin',
      date: 'Feb 4, 2024',
      readTime: '8 min read',
      content: 'Full article content here...',
    },
  ];

  const categories = ['All', ...new Set(blogPosts.map(post => post.category))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter(post => post.category === activeCategory);

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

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
        className="h-80 bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&h=500&fit=crop)',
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Travel Blog</h1>
          <p className="text-lg md:text-xl text-gray-200">Stories, tips, and inspiration for your next journey</p>
        </motion.div>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        className="max-w-6xl mx-auto px-4 py-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category, idx) => (
            <motion.button
              key={idx}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-orange-600 text-white shadow-lg'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Featured Post */}
      {featuredPost && (
        <motion.section
          className="max-w-6xl mx-auto px-4 py-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Featured Story</h2>

          <motion.div
            className="bg-white rounded-lg overflow-hidden shadow-xl"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {/* Featured Image */}
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Featured Content */}
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <span className="inline-block bg-orange-100 text-orange-600 text-xs font-bold px-4 py-2 rounded-full mb-4">
                    {featuredPost.category}
                  </span>

                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    {featuredPost.title}
                  </h3>

                  <p className="text-gray-600 text-lg mb-6">
                    {featuredPost.excerpt}
                  </p>

                  {/* Post Meta */}
                  <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <User size={16} />
                      {featuredPost.author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      {featuredPost.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} />
                      {featuredPost.readTime}
                    </div>
                  </div>

                  {/* Read More Button */}
                  <motion.button
                    className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                    whileHover={{ x: 5 }}
                  >
                    Read More
                    <ArrowRight size={18} />
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.section>
      )}

      {/* Blog Grid */}
      <motion.section
        className="max-w-6xl mx-auto px-4 py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Latest Stories</h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {remainingPosts.map((post) => (
            <motion.article
              key={post.id}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              variants={itemVariants}
              whileHover={{ y: -5 }}
            >
              {/* Post Image */}
              <div className="relative h-48 overflow-hidden bg-gray-200">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Post Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Post Meta */}
                <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4 border-t pt-4">
                  <div className="flex items-center gap-1">
                    <User size={14} />
                    {post.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    {post.readTime}
                  </div>
                </div>

                {/* Read More Link */}
                <motion.button
                  className="text-orange-600 font-semibold hover:text-orange-700 flex items-center gap-2 group"
                  whileHover={{ x: 5 }}
                >
                  Read More
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.section>

      {/* Newsletter CTA */}
      <motion.section
        className="bg-gradient-to-r from-orange-50 to-teal-50 py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-2xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get Travel Inspiration Weekly
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Subscribe to our newsletter for exclusive stories, tips, and special offers.
          </p>
          <div className="flex gap-3 flex-col sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-orange-600"
            />
            <motion.button
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Subscribe
            </motion.button>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default BlogPage;
