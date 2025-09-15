import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { Box, Typography, Radio, Slider, Divider } from '@mui/material';
import './priceContent.css';
import { extractPriceFilterData, filterFlightsByPriceRange } from '../../utils/flight-utils';
import { sampleFlightData } from '../../constants/sample-data';
import { priceRadioOptions } from '../../constants/filter-constants';
import { useDispatch, useSelector } from 'react-redux';
import { setFilteredFlightsData, updateFilters, setInitialPriceRange } from '../../store/slices/flightSlice';

const PriceContent = () => {
  const dispatch = useDispatch();
  const { initialFlightsData, filters } = useSelector((state) => state.flight);
  
  const priceFilterData = useMemo(() => extractPriceFilterData(sampleFlightData), []);
  const dataMinPrice = priceFilterData.pr.minPrice;
  const dataMaxPrice = priceFilterData.pr.maxPrice;

  const priceRange = filters.priceRange ? [filters.priceRange.min, filters.priceRange.max] : [dataMinPrice, dataMaxPrice];

  useEffect(() => {
    if (!filters.initialPriceRange || filters.initialPriceRange.min === 0) {
      dispatch(setInitialPriceRange({ min: dataMinPrice, max: dataMaxPrice }));
    }
  }, [dispatch, dataMinPrice, dataMaxPrice, filters.initialPriceRange]);

  const handlePriceRangeChange = useCallback((event, newValue) => {
    dispatch(updateFilters({
      priceRange: { min: newValue[0], max: newValue[1] }
    }));
    
    const filteredFlight = filterFlightsByPriceRange(initialFlightsData, newValue[0], newValue[1]);
    dispatch(setFilteredFlightsData(filteredFlight));
  }, [dispatch, initialFlightsData]);

  return (
    <Box className="price-content">
      <Box className="price-content__inner">
        <Box className="price-content__radio-options">
          {priceRadioOptions.map(({ key, label, value, name, ariaLabel, showDivider }) => (
            <React.Fragment key={key}>
              <Box className="price-content__radio-option">
                <Typography className="price-content__radio-label">
                  {label}
                </Typography>
                <Radio
                  value={value}
                  name={name}
                  size="small"
                  className="price-content__custom-radio"
                />
              </Box>
              {showDivider && <Divider className="price-content__radio-divider" />}
            </React.Fragment>
          ))}
        </Box>

        <Box className="price-content__slider-container">
          <Box className="price-content__range-display">
            <Typography className="price-content__value">
              ₹{priceRange[0].toLocaleString()}
            </Typography>
            <Typography className="price-content__value">
              ₹{priceRange[1].toLocaleString()}
            </Typography>
          </Box>
          
          <Slider
            value={priceRange}
            onChange={handlePriceRangeChange}
            valueLabelDisplay="off"
            min={dataMinPrice}    
            max={dataMaxPrice}   
            step={100}           
            className="price-content__slider"
          />
        </Box>
      </Box>
    </Box>
  );
};

export default PriceContent;