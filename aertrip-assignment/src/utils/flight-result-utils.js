export const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
};

export const formatPrice = (price) => {
    return `₹ ${price.toLocaleString()}`;
};

export const getAirlineName = (airlineCode) => {
    const airlineNames = {
      UK: "Vistara",
      "6E": "IndiGo",
      SG: "SpiceJet",
      AI: "Air India",
      G8: "GoAir",
      IX: "Air India Express",
      I5: "AirAsia India",
    };
    return airlineNames[airlineCode] || airlineCode;
};

export const getCityName = (airportCode) => {
    const cityNames = {
      BOM: "Mumbai",
      DEL: "Delhi",
      CCU: "Kolkata",
      BLR: "Bangalore",
      MAA: "Chennai",
      HYD: "Hyderabad",
      AMD: "Ahmedabad",
      PNQ: "Pune",
      COK: "Kochi",
      TRV: "Trivandrum",
    };
    return cityNames[airportCode] || airportCode;
};

export const isPastFlight = (departureTime, departureDate) => {
    const now = new Date("14/09/2025");
    const flightDateTime = new Date(`${departureDate} ${departureTime}`);
    return flightDateTime < now;
};