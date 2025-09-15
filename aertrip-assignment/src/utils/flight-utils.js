/**
 * Transform flights data to extract all j arrays from the first flight only
 * @param {Object} sampleFlightData - The sample flight data object
 * @returns {Array} Array containing all j array objects from the first flight
 */
export const transformFlightsData = (sampleFlightData) => {
    if (
      !sampleFlightData ||
      !sampleFlightData.data ||
      !sampleFlightData.data.flights ||
      !Array.isArray(sampleFlightData.data.flights) ||
      sampleFlightData.data.flights.length === 0
    ) {
      return [];
    }
  
    const firstFlight = sampleFlightData.data.flights[0]; 
    const allJArrays = [];
  
    if (firstFlight.results && firstFlight.results.j && Array.isArray(firstFlight.results.j)) {
      allJArrays.push(...firstFlight.results.j);
    }
  
    return allJArrays;
  };
  

/**
 * Extract f array data for price filter from sample data
 * @param {Object} sampleFlightData - The sample flight data object
 * @returns {Object} Price filter data from f array
 */
export const extractPriceFilterData = (sampleFlightData) => {
  if (!sampleFlightData || !sampleFlightData.data || !sampleFlightData.data.flights) {
    return {
      pr: { minPrice: 0, maxPrice: 100000 }
    };
  }

  const firstFlight = sampleFlightData.data.flights[0];
  if (firstFlight && firstFlight.results && firstFlight.results.f && firstFlight.results.f[0]) {
    const fData = firstFlight.results.f[0];
    return {
      pr: {
        minPrice: fData.pr?.minPrice || 0,
        maxPrice: fData.pr?.maxPrice || 100000
      }
    };
  }

  return {
    pr: { minPrice: 0, maxPrice: 100000 }
  };
};

/**
 * Sort flights by farepr in ascending order (low → high)
 * @param {Array} flightsArray - Array of flight objects
 * @returns {Array} Sorted array of flights
 */
export const sortFlightsByFare = (flightsArray) => {
    if (!Array.isArray(flightsArray)) {
      return [];
    }
    return [...flightsArray].sort((a, b) => {
      const fareA = a?.farepr ?? Infinity; // handle missing farepr
      const fareB = b?.farepr ?? Infinity;
      return fareA - fareB;
    });
  };

export const sortFlightsByDuration = (flightsArray) => {
    if (!Array.isArray(flightsArray)) {
      return [];
    }
    return [...flightsArray].sort((a, b) => {
      const fareA = a?.tt[0] ?? Infinity; // handle missing farepr
      const fareB = b?.tt[0] ?? Infinity;
      return fareA - fareB;
    });
  };

  /**
 * Sort flights by earliest departure time (ascending)
 * @param {Array} flightsArray - Array of flight objects
 * @returns {Array} Sorted array of flights
 */
export const sortFlightsByEarliestDeparture = (flightsArray) => {
    if (!Array.isArray(flightsArray)) {
      return [];
    }
  
    return [...flightsArray].sort((a, b) => {
      const timeA = a?.dt ? convertTimeToMinutes(a.dt) : Infinity;
      const timeB = b?.dt ? convertTimeToMinutes(b.dt) : Infinity;
      return timeA - timeB;
    });
  };

  
  /**
 * Sort flights by earliest arrival time (ascending)
 * @param {Array} flightsArray - Array of flight objects
 * @returns {Array} Sorted array of flights
 */
export const sortFlightsByEarliestArrival = (flightsArray) => {
    if (!Array.isArray(flightsArray)) {
      return [];
    }
  
    return [...flightsArray].sort((a, b) => {
      const timeA = a?.at ? convertTimeToMinutes(a.at) : Infinity;
      const timeB = b?.at ? convertTimeToMinutes(b.at) : Infinity;
      return timeA - timeB;
    });
  };
  
  /**
   * Convert "HH:MM" string to minutes since midnight
   * @param {string} timeStr - Time in "HH:MM" format
   * @returns {number} Minutes since midnight
   */
  const convertTimeToMinutes = (timeStr) => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    return hours * 60 + minutes;
  };
  
  /**
 * filters flights by their fare range
 * @param {Array} flightsArray - Array of flight objects
 * @param {Object} options - Filter options
 * @param {number} options.minPrice - Minimum price (inclusive)
 * @param {number} options.maxPrice - Maximum price (inclusive)
 * @returns {Array} Filtered array of flights
 */
  export const filterFlightsByPriceRange = (flightsArray, minPrice, maxPrice) => {
    if (!Array.isArray(flightsArray) || flightsArray.length === 0) {
      return [];
    }
  
    return flightsArray.filter(flight => {
      const price = flight?.farepr;
      return typeof price === 'number' && 
             !isNaN(price) && 
             price >= minPrice && 
             price <= maxPrice;
    });
  };
  