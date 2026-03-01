// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-blue-900 shadow-md mt-auto py-4">
      <div className="max-w-7xl mx-auto px-4 text-center text-gray-600 dark:text-gray-300">
        <p>© Alaa Moustafa{new Date().getFullYear()} NewsApp. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;