import React from 'react';

export const RegisterForm = () => {
  return (
    <form>
      <h2>Create Account</h2>
      <label htmlFor="username">Username</label>
      <input id="username" type="text" placeholder="Enter username" />
      
      <button type="submit">Submit Registration</button>
    </form>
  );
};