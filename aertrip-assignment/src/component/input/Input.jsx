import React, { useState } from 'react';
import './input.css';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

const Input = ({ 
  value = '', 
  onChange, 
  placeholder = '', 
  label = '',
  code = '',
  subValue = '',
  disabled = false,
  type = 'text',
  className = '',
  showNavigation = false,
  ...props 
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <div className={`input ${className}`}>
      {label && <div className="input__top-label">{label}</div>}
      <div className={`input__wrapper ${isFocused ? 'focused' : ''} ${value ? 'has-value' : ''}`}>
        <div className="input__content">
          <div className="input__main-value">
            {className.includes('depart-field') && code ? (
              <>
                <span className="main-value">{value || placeholder}</span>
                <span className="sub-value">{subValue}</span>
              </>
            ) : (
              value || placeholder
            )}
          </div>
            {showNavigation?
            <div className="date-navigation">
              <ChevronLeftIcon className="date-arrow" />
              <ChevronRightIcon className="date-arrow" />
            </div>:<div className="input__code">
              {code}
            </div>}
        </div>
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="input__field"
          {...props}
        />
      </div>
    </div>
  );
};

export default Input;