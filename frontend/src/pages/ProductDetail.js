import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <Link to="/products" className="inline-flex items-center text-primary-400 hover:text-primary-300 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Products
          </Link>
          <h1 className="text-4xl font-bold text-white mb-4">Product Details</h1>
          <p className="text-dark-300 mb-4">Product ID: {id}</p>
          <p className="text-dark-300 mb-8">Product detail page coming soon...</p>
          <Link to="/products" className="btn-primary">
            Browse Products
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDetail; 