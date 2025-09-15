import React, { useState } from 'react';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import './bookingSection.css';
import Input from '../input/Input';
import Dropdown from '../drop-down/Dropdown';

const BookingSection = () => {
  const [tripType, setTripType] = useState('oneway');
  const [passengers, setPassengers] = useState('2passengers');
  const [classType, setClassType] = useState('economy');
  const [recentSearches, setRecentSearches] = useState('recent');
  
  const [fromValue, setFromValue] = useState('Delhi');
  const [toValue, setToValue] = useState('Mumbai');
  const [departValue, setDepartValue] = useState('31 Mar');

  const tripOptions = [
    { value: 'oneway', label: 'Oneway' },
    { value: 'twoway', label: 'Twoway' }
  ];

  const passengerOptions = [
    { value: '2passengers', label: '2 Passenger' },
    { value: '3passengers', label: '3 Passengers' }
  ];

  const classOptions = [
    { value: 'economy', label: 'Economy' },
    { value: 'business', label: 'Business' }
  ];

  const recentSearchesOptions = [
    { value: 'recent', label: 'Recent Searches' },
    { value: 'saved', label: 'Saved Searches' }
  ];

  const handleSwapLocations = () => {
    const temp = fromValue;
    setFromValue(toValue);
    setToValue(temp);
  };

  return (
    <div className="booking-section">
      <div className="booking-section__header">
        <div className="booking-section__dropdown-options">
          <Dropdown
            value={tripType}
            onChange={(e) => setTripType(e.target.value)}
            options={tripOptions}
            className="booking-section__dropdown"
            preset="default"
          />
          
          <Dropdown
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            options={passengerOptions}
            className="booking-section__dropdown"
            preset="default"
          />
          
          <Dropdown
            value={classType}
            onChange={(e) => setClassType(e.target.value)}
            options={classOptions}
            className="booking-section__dropdown"
            preset="default"
          />
        </div>
        
        <div className="booking-section__recent-searches">
          <Dropdown
            value={recentSearches}
            onChange={(e) => setRecentSearches(e.target.value)}
            options={recentSearchesOptions}
            className="booking-section__dropdown"
            preset="default"
          />
        </div>
      </div>

      <div className="booking-section__form">
        <div className="booking-section__input-group">
          <Input
            value={fromValue}
            onChange={(e) => setFromValue(e.target.value)}
            label="From"
            code="DEL"
            className="location-input"
          />
          
          <div className="booking-section__swap-button" onClick={handleSwapLocations}>
            <SwapHorizIcon />
          </div>
          
          <Input
            value={toValue}
            onChange={(e) => setToValue(e.target.value)}
            label="To"
            code="BOM"
            className="location-input"
          />
          
          <div className="booking-section__depart-input">
            <Input
              value={departValue}
              onChange={(e) => setDepartValue(e.target.value)}
              label="Depart"
              subValue="Fri"
              code='<  >'
              showNavigation={true}
              className="location-input depart-field"
            />
          </div>
          
          <button className="booking-section__search-button">
            Search
          </button>
        </div>
      </div>

    </div>
  );
};

export default BookingSection;