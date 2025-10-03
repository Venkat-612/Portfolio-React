import React from 'react';
import '../styles/Footer.css';

import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-8 bg-gray-900/50 border-t border-gray-700/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-gray-400 flex items-center justify-center space-x-2">
            <span>© 2025 Venkat. Built with</span>
            <Heart size={16} className="text-red-500" />
            <span>using React.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
