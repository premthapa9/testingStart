import React, { useState, useEffect } from 'react';

export const AsyncBanner = () => {
  const [message, setMessage] = useState('Loading status...');

  useEffect(() => {
    const timer = setTimeout(() => {
      setMessage('System Operational');
    }, 300); // Simulated delay
    return () => clearTimeout(timer);
  }, []);

  return <div><h1>{message}</h1></div>;
};