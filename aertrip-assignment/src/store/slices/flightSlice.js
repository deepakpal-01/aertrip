import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  flightsData: [],
  initialFlightsData: [],
  selectedFlightIndex: 0,
  loading: false,
  error: null,
  filters: {
    priceRange: { min: 0, max: 100000 },
    initialPriceRange: { min: 0, max: 100000 }, 
    airlines: [],
    departureTime: null,
    arrivalTime: null,
  },
  sortBy: 'price',
};

const flightSlice = createSlice({
  name: 'flight',
  initialState,
  reducers: {
    setFlightsData: (state, action) => {
      state.flightsData = action.payload;
      state.loading = false;
      state.error = null;
    },
    setInitialFlightData: (state,action) => {
      state.initialFlightsData = action.payload
    },
    setFilteredFlightsData: (state, action) => {
        state.flightsData = action.payload;
      },
    setSelectedFlightIndex: (state, action) => {
      state.selectedFlightIndex = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    updateFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setInitialPriceRange: (state, action) => {
      state.filters.initialPriceRange = action.payload;
      state.filters.priceRange = action.payload; 
    },
    resetPriceRange: (state) => {
      state.filters.priceRange = state.filters.initialPriceRange;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
    resetFlightState: (state) => {
      return initialState;
    },
  },
});

export const {
  setFlightsData,
  setInitialFlightData,
  setFilteredFlightsData,
  setSelectedFlightIndex,
  setLoading,
  setError,
  updateFilters,
  setInitialPriceRange,
  resetPriceRange,
  setSortBy,
  clearFilters,
  resetFlightState,
} = flightSlice.actions;

export default flightSlice.reducer;
