import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 hero-gradient">
        <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-md w-full"
      >
        <div className="card text-center">
          <Link to="/" className="inline-block mb-6">
            <h2 className="text-3xl font-bold gradient-text">VEXO</h2>
          </Link>
          <h3 className="text-2xl font-bold text-white mb-4">Register</h3>
          <p className="text-dark-300 mb-8">Registration form coming soon...</p>
          <Link to="/login" className="btn-primary">
            Back to Login
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Register; 