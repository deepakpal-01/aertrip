import React, { useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import { setSelectedFlightIndex } from "../../store/slices/flightSlice";
import { formatDuration, formatPrice, getAirlineName, getCityName, isPastFlight } from "../../utils/flight-result-utils";
import "./flightResult.css";

const FlightResult = ({ flightData }) => {
  const dispatch = useDispatch();

  const normalizeFlightData = useCallback(() => {
    return flightData;
  }, [flightData]);

  const getTimeSlots = useCallback(() => {
    const normalizedData = normalizeFlightData();
    
    if (Array.isArray(normalizedData)) {
      return normalizedData.map((flightData, index) => {
        return {
          time: flightData.dt, 
          index: index,
          isPast: isPastFlight(
            flightData.dt,
            flightData.dd || new Date().toISOString().split("T")[0]
          ),
        };
      });
    }

    const flights = normalizedData?.leg?.[0]?.flights;
    if (!flights || !Array.isArray(flights)) {
      return [];
    }

    return flights.map((flightData, index) => {
      return {
        time: flightData.dt, 
        index: index,
        isPast: isPastFlight(
          flightData.dt,
          flightData.dd || new Date().toISOString().split("T")[0]
        ),
      };
    });
  }, [normalizeFlightData]);

  useEffect(() => {
    const timeSlots = getTimeSlots();
    const futureFlights = timeSlots.filter((slot) => !slot.isPast);

    if (futureFlights.length > 0) {
      dispatch(setSelectedFlightIndex(futureFlights[0].index));
    } else if (timeSlots.length > 0) {
      dispatch(setSelectedFlightIndex(timeSlots[timeSlots.length - 1].index));
    }
  }, [getTimeSlots, dispatch]);

  const normalizedData = normalizeFlightData();

  if (!normalizedData) {
    return (
      <div className="flight-result__container">No flight data available</div>
    );
  }

  const flight = normalizedData;
  const selectedFlightData = { farepr: flight?.farepr || 0 };

  if (!flight) {
    return <div className="flight-result__container">Invalid flight data</div>;
  }

  return (
    <div className="flight-result">
      <div className="flight-result__card">
        <div className="flight-result__info">
          <div className="flight-result__airline-section">
            <div className="flight-result__airline-logo">
              <div className="flight-result__airline-icon">✈</div>
            </div>
            <span className="flight-result__airline-name">{getAirlineName(flight.pca || flight.al)}</span>
          </div>

          <div className="flight-result__route-section">
            <div className="flight-result__departure-section">
              <div className="flight-result__time">{flight?.dt || 'N/A'}</div>
              <div className="flight-result__airport">
                {getCityName(flight.leg?.[0]?.flights?.[0]?.fr)} {flight.leg?.[0]?.flights?.[0]?.dtm || ''}
              </div>
            </div>
            <div className="flight-result__path">
              <div className="flight-result__duration">{formatDuration(flight?.tt || 0)}</div>
              <div className="flight-result__path-line">
                <div className="flight-result__path-dots"></div>
                <div className="flight-result__airplane-icon">✈</div>
                <div className="flight-result__path-dots"></div>
              </div>
            </div>
            <div className="flight-result__arrival-section">
              <div className="flight-result__time">{flight?.at || 'N/A'}</div>
              <div className="flight-result__airport">
                {getCityName(flight.leg?.[0]?.flights?.[0]?.to)} {flight.leg?.[0]?.flights?.[0]?.atm || ''}
              </div>
            </div>
          </div>        
          <div className="flight-result__price-section">
            <div className="flight-result__price">
              {formatPrice(selectedFlightData.farepr)}
            </div>
            <button className="flight-result__view-fares-btn">View Fares</button>
            <div className="flight-result__more-options">⋮</div>
          </div>
        </div>

        <div className="flight-result__bottom-info">
          <div className="flight-result__left-info">
            <div className="flight-result__rating">
              <span className="flight-result__rating-icon">💬</span>
              <span className="flight-result__rating-value">10.0</span>
            </div>
            <div className="flight-result__baggage">
              <span className="flight-result__baggage-icon">🗑</span>
              <span className="flight-result__baggage-text">
                {flight.leg?.[0]?.flights?.[0]?.bg?.ADT?.pieces || "1pc"}
              </span>
            </div>
          </div>
          <div className="flight-result__right-info">
            <div className="flight-result__wheelchair">
              <span className="flight-result__wheelchair-icon">♿</span>
              <span className="flight-result__wheelchair-count">43</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightResult;
