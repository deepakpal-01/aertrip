import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setFlightsData,setInitialFlightData } from '../../store/slices/flightSlice'
import { sortFlightsByFare, transformFlightsData } from '../../utils/flight-utils'
import { sampleFlightData } from '../../constants/sample-data'
import Header from '../../component/header/Header'
import FilterSection from '../../component/filter-section/FilterSection'
import FlightResult from '../../component/flight-result/FlightResult'

import './flight.css'

const Flights = () => {
  const dispatch = useDispatch();
  const { flightsData, initialFlightsData } = useSelector((state) => state.flight);
  
  useEffect(() => {
    const transformedFlightData = transformFlightsData(sampleFlightData);
    const sortedFlightsByPrice=sortFlightsByFare(transformedFlightData);
    dispatch(setFlightsData(sortedFlightsByPrice));
    dispatch(setInitialFlightData(sortedFlightsByPrice));
  }, [dispatch]);

  return (
    <div>
      <Header/>
      <div className='flight-screen'>
        <FilterSection/>
        <p className="flight-screen__count">
          <span className="flight-screen__count-number">{flightsData.length}</span> of{' '}
          <span className="flight-screen__count-number">{initialFlightsData.length}</span> flights
        </p>
        <div className='flight-screen__container'>
          {flightsData.map((flight, index) => (
            <FlightResult 
              key={flight.fk || flight.id || index} 
              flightData={flight}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Flights
