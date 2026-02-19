import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Globe, Leaf, Users, Star } from 'lucide-react';

const AboutPage = () => {
  const [stats, setStats] = useState({
    destinations: 0,
    travelers: 0,
    years: 0,
    countries: 0,
  });

  const [isInView, setIsInView] = useState(false);
  const statsRef = useRef(null);

  // Animated counter effect
  useEffect(() => {
    if (!isInView) return;

    const animateCounter = (start, end, duration) => {
      const steps = 60;
      const stepValue = (end - start) / steps;
      let current = start;
      const interval = setInterval(() => {
        current += stepValue;
        if (current >= end) {
          current = end;
          clearInterval(interval);
        }
        return current;
      }, duration / steps);
      return interval;
    };

    const startCount = () => {
      let destCount = 0;
      let travCount = 0;
      let yearCount = 0;
      let countCount = 0;

      const intervals = [
        setInterval(() => {
          if (destCount < 500) {
            destCount += 8;
            setStats(prev => ({ ...prev, destinations: Math.min(destCount, 500) }));
          }
        }, 10),
        setInterval(() => {
          if (travCount < 10000) {
            travCount += 160;
            setStats(prev => ({ ...prev, travelers: Math.min(travCount, 10000) }));
          }
        }, 10),
        setInterval(() => {
          if (yearCount < 15) {
            yearCount += 0.25;
            setStats(prev => ({ ...prev, years: Math.min(Math.floor(yearCount), 15) }));
          }
        }, 10),
        setInterval(() => {
          if (countCount < 50) {
            countCount += 0.8;
            setStats(prev => ({ ...prev, countries: Math.min(Math.floor(countCount), 50) }));
          }
        }, 10),
      ];

      return () => intervals.forEach(interval => clearInterval(interval));
    };

    const cleanup = startCount();
    return cleanup;
  }, [isInView]);

  // Intersection observer for stats section
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, []);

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

  const values = [
    {
      icon: Globe,
      title: 'Authentic Experiences',
      description: 'We curate genuine, immersive travel experiences that connect you with local cultures and communities.',
    },
    {
      icon: Leaf,
      title: 'Sustainable Travel',
      description: 'Our commitment to environmental responsibility ensures travel that benefits both people and planet.',
    },
    {
      icon: Users,
      title: 'Expert Guidance',
      description: 'Our experienced travel consultants provide personalized recommendations and 24/7 support.',
    },
    {
      icon: Star,
      title: 'Unforgettable Memories',
      description: 'Every journey is designed to create lasting memories and transform perspectives.',
    },
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      bio: 'Passionate traveler with 15+ years of industry experience.',
      avatar: 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=FF6B35&color=fff',
    },
    {
      name: 'Marcus Chen',
      role: 'Head of Itineraries',
      bio: 'Expert in curating unique destinations across 6 continents.',
      avatar: 'https://ui-avatars.com/api/?name=Marcus+Chen&background=16C79A&color=fff',
    },
    {
      name: 'Elena Rodriguez',
      role: 'Customer Relations Manager',
      bio: 'Dedicated to ensuring every traveler has an exceptional journey.',
      avatar: 'https://ui-avatars.com/api/?name=Elena+Rodriguez&background=1A1A2E&color=fff',
    },
    {
      name: 'David Park',
      role: 'Sustainability Officer',
      bio: 'Committed to eco-friendly and responsible tourism practices.',
      avatar: 'https://ui-avatars.com/api/?name=David+Park&background=FF6B35&color=fff',
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <motion.div
        className="h-80 bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1488748807830-63789f68bb65?w=1200&h=500&fit=crop)',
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Wanderlust Travel</h1>
          <p className="text-lg md:text-xl text-gray-200">Inspiring journeys since 2009</p>
        </motion.div>
      </motion.div>

      {/* Our Story Section */}
      <motion.section
        className="max-w-6xl mx-auto px-4 py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
            <p className="text-gray-600 text-lg mb-4">
              Founded in 2009, Wanderlust Travel began with a simple vision: to create extraordinary travel experiences
              that inspire, educate, and transform. What started as a small local travel agency has grown into a trusted
              global brand serving thousands of travelers annually.
            </p>
            <p className="text-gray-600 text-lg mb-6">
              We believe travel is more than just visiting new places; it's about building connections, understanding
              different cultures, and discovering yourself along the way. Every destination we curate and every itinerary
              we create is crafted with care, expertise, and a passion for meaningful experiences.
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
                <p className="text-gray-600">
                  To empower travelers to explore the world responsibly, creating authentic experiences that enrich
                  lives and foster global understanding.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Our Vision</h3>
                <p className="text-gray-600">
                  To be the world's most trusted travel partner, known for excellence, innovation, and a deep
                  commitment to sustainable tourism.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="rounded-lg overflow-hidden shadow-lg"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=400&fit=crop"
              alt="Team"
              className="w-full h-96 object-cover"
            />
          </motion.div>
        </div>
      </motion.section>

      {/* Stats Section */}
      <motion.section
        ref={statsRef}
        className="bg-gray-900 py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={itemVariants} className="text-white">
              <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">
                {stats.destinations}+
              </div>
              <p className="text-gray-300">Destinations</p>
            </motion.div>

            <motion.div variants={itemVariants} className="text-white">
              <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">
                {stats.travelers.toLocaleString()}+
              </div>
              <p className="text-gray-300">Happy Travelers</p>
            </motion.div>

            <motion.div variants={itemVariants} className="text-white">
              <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">
                {stats.years}+
              </div>
              <p className="text-gray-300">Years Experience</p>
            </motion.div>

            <motion.div variants={itemVariants} className="text-white">
              <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-2">
                {stats.countries}+
              </div>
              <p className="text-gray-300">Countries Served</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Our Values Section */}
      <motion.section
        className="max-w-6xl mx-auto px-4 py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Our Core Values</h2>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {values.map((value, idx) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={idx}
                className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-lg text-center hover:shadow-lg transition-shadow"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="flex justify-center mb-4">
                  <Icon size={40} className="text-orange-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.section>

      {/* Team Section */}
      <motion.section
        className="bg-gradient-to-b from-gray-50 to-white py-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">Meet Our Team</h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {team.map((member, idx) => (
              <motion.div
                key={idx}
                className="bg-white rounded-lg overflow-hidden shadow-lg text-center hover:shadow-xl transition-shadow"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="text-orange-600 font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default AboutPage;
