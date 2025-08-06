import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
        setCart([]);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity = 1, selectedOptions = {}) => {
    setCart(prevCart => {
      const existingItemIndex = prevCart.findIndex(
        item => item.id === product.id && 
        JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
      );

      if (existingItemIndex > -1) {
        // Update existing item
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += quantity;
        toast.success(`Updated ${product.name} quantity`);
        return updatedCart;
      } else {
        // Add new item
        const newItem = {
          id: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.mainImage,
          quantity,
          selectedOptions,
          brand: product.brand,
          category: product.category,
        };
        toast.success(`${product.name} added to cart`);
        return [...prevCart, newItem];
      }
    });
  };

  const removeFromCart = (itemId, selectedOptions = {}) => {
    setCart(prevCart => {
      const filteredCart = prevCart.filter(
        item => !(item.id === itemId && 
        JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions))
      );
      toast.success('Item removed from cart');
      return filteredCart;
    });
  };

  const updateQuantity = (itemId, quantity, selectedOptions = {}) => {
    if (quantity <= 0) {
      removeFromCart(itemId, selectedOptions);
      return;
    }

    setCart(prevCart => {
      return prevCart.map(item => {
        if (item.id === itemId && 
            JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)) {
          return { ...item, quantity };
        }
        return item;
      });
    });
  };

  const clearCart = () => {
    setCart([]);
    toast.success('Cart cleared');
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => {
      return total + (item.price * item.quantity);
    }, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  const getCartItems = () => {
    return cart;
  };

  const isInCart = (productId, selectedOptions = {}) => {
    return cart.some(
      item => item.id === productId && 
      JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
    );
  };

  const getItemQuantity = (productId, selectedOptions = {}) => {
    const item = cart.find(
      item => item.id === productId && 
      JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
    );
    return item ? item.quantity : 0;
  };

  const value = {
    cart,
    loading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
    getCartItems,
    isInCart,
    getItemQuantity,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}; 