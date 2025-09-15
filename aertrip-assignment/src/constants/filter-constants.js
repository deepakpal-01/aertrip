import { sortFlightsByDuration, sortFlightsByEarliestArrival, sortFlightsByEarliestDeparture, sortFlightsByFare } from "../utils/flight-utils";

export const INITIAL_FILTER_VALUES = {
    sort: 'price',
    times: 'Time',
    airlines: 'Airlines',
    stops: 'Stop',
    duration: 'Duration',
    airports: 'Airports',
    price: 'Price',
    aircrafts: 'Aircrafts'
  };
  
export const SORT_OPTIONS = [
    { value: 'price', label: 'Price', subLabel: 'Low to high' },
    { value: 'departure', label: 'Departure', subLabel: 'Earliest first' },
    { value: 'arrival', label: 'Arrival', subLabel: 'Earliest first' },
    { value: 'duration', label: 'Duration', subLabel: 'Shortest first' },
  ];
  
export const FILTER_OPTIONS = {
    times: [
      { value: 'Time', label: 'Times' },
      { value: 'morning', label: 'Morning' },
      { value: 'afternoon', label: 'Afternoon' },
      { value: 'evening', label: 'Evening' },
      { value: 'night', label: 'Night' },
    ],
    airlines: [
      { value: 'Airlines', label: 'Airlines' },
      { value: 'indigo', label: 'IndiGo' },
      { value: 'spicejet', label: 'SpiceJet' },
      { value: 'air-india', label: 'Air India' },
      { value: 'vistara', label: 'Vistara' },
      { value: 'goair', label: 'GoAir' },
    ],
    stops: [
      { value: 'Stop', label: 'Stops' },
      { value: 'nonstop', label: 'Non-stop' },
      { value: '1-stop', label: '1 Stop' },
      { value: '2-stops', label: '2+ Stops' },
    ],
    duration: [
      { value: 'Duration', label: 'Duration' },
      { value: 'short', label: 'Short', subLabel: '< 3h' },
      { value: 'medium', label: 'Medium', subLabel: '3-6h' },
      { value: 'long', label: 'Long', subLabel: '> 6h' },
    ],
    airports: [
      { value: 'Airports', label: 'Airports' },
      { value: 'delhi', label: 'Delhi (DEL)' },
      { value: 'mumbai', label: 'Mumbai (BOM)' },
      { value: 'bangalore', label: 'Bangalore (BLR)' },
      { value: 'chennai', label: 'Chennai (MAA)' },
    ],
    price: [
      { value: 'Price', label: 'Price' },
      { value: 'under-5k', label: 'Under ₹5,000' },
      { value: '5k-10k', label: '₹5,000 - ₹10,000' },
      { value: '10k-20k', label: '₹10,000 - ₹20,000' },
      { value: 'over-20k', label: 'Over ₹20,000' },
    ],
    aircrafts: [
      { value: 'Aircrafts', label: 'Aircrafts' },
      { value: 'boeing', label: 'Boeing' },
      { value: 'airbus', label: 'Airbus' },
      { value: 'atr', label: 'ATR' },
      { value: 'bombardier', label: 'Bombardier' },
    ]
  };
  
  export const SORT_FUNCTIONS = {
    price: sortFlightsByFare,
    duration: sortFlightsByDuration,
    departure: sortFlightsByEarliestDeparture,
    arrival: sortFlightsByEarliestArrival
  };

  export const priceRadioOptions = [
    {
      key: 'showIncentive',
      label: 'Show Incentive (INC)',
      value: 'incentive',
      name: 'incentive-radio',
      ariaLabel: 'Show Incentive',
    },
    {
      key: 'showNetPrice',
      label: 'Show Net Price (NET)',
      value: 'netPrice',
      name: 'netprice-radio',
      ariaLabel: 'Show Net Price',
      showDivider: true
    },
    {
      key: 'refundableOnly',
      label: 'Refundable fares only',
      value: 'refundable',
      name: 'refundable-radio',
      ariaLabel: 'Refundable fares only',
    }
  ];