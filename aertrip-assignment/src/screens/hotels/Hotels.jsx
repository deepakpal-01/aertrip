import React from 'react';
import Header from '../../component/header/Header';

const Hotels = () => {
  return (
    <div>
      <Header />
      <main style={{ padding: '40px', textAlign: 'center' }}>
        <h1>Hotel Booking</h1>
        <p>Find and book the perfect hotel for your stay</p>
      </main>
    </div>
  );
};

export default Hotels;