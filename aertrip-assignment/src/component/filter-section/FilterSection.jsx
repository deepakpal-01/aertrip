import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFlightsData, updateFilters, resetPriceRange, clearFilters } from '../../store/slices/flightSlice';
import TuneIcon from '@mui/icons-material/Tune';
import './filterSection.css';
import Dropdown from '../drop-down/Dropdown';
import PriceContent from '../price-content/PriceContent';
import { FILTER_OPTIONS, INITIAL_FILTER_VALUES, SORT_OPTIONS ,SORT_FUNCTIONS} from '../../constants/filter-constants';


const FilterSection = () => {
  const dispatch = useDispatch();
  const { flightsData,initialFlightsData } = useSelector((state) => state.flight);

  const [filters, setFilters] = useState(INITIAL_FILTER_VALUES);

  const updateReduxFilters = useCallback(() => {
    dispatch(updateFilters({
      airlines: filters.airlines !== 'Airlines' ? [filters.airlines] : [],
      departureTime: filters.times !== 'Time' ? filters.times : null,
      arrivalTime: null,
    }));
  }, [ filters.airlines, filters.times, dispatch]);

  useEffect(() => {
    updateReduxFilters();
  }, [updateReduxFilters]);

  const handleFilterChange = useCallback((filterType, value) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  }, []);

  const handleSortChange = useCallback((e) => {
    const sortValue = e.target.value;
    handleFilterChange('sort', sortValue);
    
    const sortFunction = SORT_FUNCTIONS[sortValue];
    if (sortFunction && flightsData?.length) {
      const sortedFlights = sortFunction(flightsData);
      dispatch(setFlightsData(sortedFlights));
    }
  }, [flightsData, handleFilterChange, dispatch]);

  const handleClearFilters = useCallback(() => {
    setFilters(INITIAL_FILTER_VALUES);
    dispatch(clearFilters());
    dispatch(resetPriceRange());

    if (initialFlightsData?.length) {
      dispatch(setFlightsData(initialFlightsData));
    }
  }, [dispatch, initialFlightsData]);

  const dropdownConfigs = useMemo(() => [
    {
      key: 'sort',
      value: filters.sort,
      onChange: handleSortChange,
      options: SORT_OPTIONS,
      title: 'Sort'
    },
    {
        key: 'price',
        value: filters.price,
        onChange: (e) => handleFilterChange('price', e.target.value),
        options: FILTER_OPTIONS.price,
        title: 'Price',
        paperContent: PriceContent
    },
    {
      key: 'times',
      value: filters.times,
      onChange: (e) => handleFilterChange('times', e.target.value),
      options: FILTER_OPTIONS.times,
      title: 'Time'
    },
    {
      key: 'airlines',
      value: filters.airlines,
      onChange: (e) => handleFilterChange('airlines', e.target.value),
      options: FILTER_OPTIONS.airlines,
      title: 'Airlines'
    },
    {
      key: 'stops',
      value: filters.stops,
      onChange: (e) => handleFilterChange('stops', e.target.value),
      options: FILTER_OPTIONS.stops,
      title: 'Stop'
    },
    {
      key: 'duration',
      value: filters.duration,
      onChange: (e) => handleFilterChange('duration', e.target.value),
      options: FILTER_OPTIONS.duration,
      title: 'Duration'
    },
    {
      key: 'airports',
      value: filters.airports,
      onChange: (e) => handleFilterChange('airports', e.target.value),
      options: FILTER_OPTIONS.airports,
      title: 'Airports'
    },
    {
      key: 'aircrafts',
      value: filters.aircrafts,
      onChange: (e) => handleFilterChange('aircrafts', e.target.value),
      options: FILTER_OPTIONS.aircrafts,
      title: 'Aircrafts'
    }
  ], [filters, handleFilterChange, handleSortChange]);

  return (
    <div className="filter-section">
      <div className="filter-section__container">
        <div className="filter-section__icon" onClick={handleClearFilters}>
          <TuneIcon />
        </div>
        
        <div className="filter-section__buttons">
          {dropdownConfigs.map(({ key, value, onChange, options, title, paperContent }) => (
            <Dropdown
              key={key}
              value={value}
              onChange={onChange}
              options={options}
              className="filter-section__dropdown"
              preset="default"
              title={title}
              {...(paperContent && { paperContent })}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterSection;