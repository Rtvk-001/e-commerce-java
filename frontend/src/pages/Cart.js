import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';

const Cart = () => {
  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <ShoppingCart className="w-16 h-16 text-primary-400 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-white mb-4">Shopping Cart</h1>
          <p className="text-dark-300 mb-8">Cart functionality coming soon...</p>
          <Link to="/products" className="btn-primary">
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Cart; 