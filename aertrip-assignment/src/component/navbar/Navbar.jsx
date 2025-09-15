import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import LightModeIcon from '@mui/icons-material/LightMode';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

const Navbar = () => {
  const location = useLocation();
  const LOGO_URL = "https://cdn_beta.aertrip.com/beta/v2_d_app/1901/dist/4392c80dcf7394e51ed0.svg";

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.includes(path)) return true;
    return false;
  };

  return (
    <nav className="navbar">
      <div className="navbar__left">
        <Link to="/" className="navbar__logo">
          <img 
            src={LOGO_URL}
            alt="Logo" 
            className="navbar__logo-image"
          />
        </Link>
      </div>
      <div className="navbar__center">
        <ul className="navbar__menu">
          <li className={`navbar__item ${isActive('/') ? 'active' : ''}`}>
            <Link to="/" className="navbar__link">FLIGHTS</Link>
          </li>
          <li className={`navbar__item ${isActive('/hotels') ? 'active' : ''}`}>
            <Link to="/hotels" className="navbar__link">HOTELS</Link>
          </li>
          <li className={`navbar__item ${isActive('/visa') ? 'active' : ''}`}>
            <Link to="/visa" className="navbar__link">VISA</Link>
          </li>
          <li className={`navbar__item ${isActive('/holidays') ? 'active' : ''}`}>
            <Link to="/holidays" className="navbar__link">HOLIDAYS</Link>
          </li>
        </ul>
      </div>
      <div className="navbar__right">
        <div className="navbar__icon-item">
          <LightModeIcon className="navbar__icon" />
        </div>
        <div className="navbar__icon-item">
          <Link to="/holidays" className="navbar__link">TRIPS</Link>
        </div>
        <div className="navbar__icon-item">
          <AccountCircleIcon className="navbar__icon" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;