import React, { useState } from 'react';
import './Header.css';
import Navbar from '../navbar/Navbar'
import BookingSection from '../booking-section/BookingSection';
import './header.css';

const Header = () => {

  return (
    <header className="header">
    <Navbar/>
    <BookingSection/>
    </header>
  );
};

export default Header;