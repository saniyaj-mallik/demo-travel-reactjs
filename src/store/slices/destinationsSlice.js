import { createSlice } from '@reduxjs/toolkit';
import { destinations } from '../../data/destinations';

const initialState = {
  allDestinations: destinations,
  filteredDestinations: destinations,
  searchQuery: '',
  selectedCategory: 'all',
  selectedContinent: 'all',
};

const destinationsSlice = createSlice({
  name: 'destinations',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      applyFilters(state);
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
      applyFilters(state);
    },
    setSelectedContinent: (state, action) => {
      state.selectedContinent = action.payload;
      applyFilters(state);
    },
    resetFilters: (state) => {
      state.searchQuery = '';
      state.selectedCategory = 'all';
      state.selectedContinent = 'all';
      state.filteredDestinations = state.allDestinations;
    },
  },
});

const applyFilters = (state) => {
  let filtered = state.allDestinations;

  // Filter by search query
  if (state.searchQuery) {
    const query = state.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (dest) =>
        dest.name.toLowerCase().includes(query) ||
        dest.country.toLowerCase().includes(query) ||
        dest.description.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (state.selectedCategory !== 'all') {
    filtered = filtered.filter((dest) => dest.category === state.selectedCategory);
  }

  // Filter by continent
  if (state.selectedContinent !== 'all') {
    filtered = filtered.filter((dest) => dest.continent === state.selectedContinent);
  }

  state.filteredDestinations = filtered;
};

export const { setSearchQuery, setSelectedCategory, setSelectedContinent, resetFilters } =
  destinationsSlice.actions;
export default destinationsSlice.reducer;
