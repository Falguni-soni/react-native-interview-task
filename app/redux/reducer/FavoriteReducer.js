import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favorites: [],
};

const favoriteSlice = createSlice({
  name: 'favorite',
  initialState,
  reducers: {
    toggleFavorite: (state, action) => {
      const event = action.payload;

      const exists = state.favorites.find(
        item => item.event_date_id === event.event_date_id,
      );

      if (exists) {
        state.favorites = state.favorites.filter(
          item => item.event_date_id !== event.event_date_id,
        );
      } else {
        state.favorites.push(event);
      }
    },

    clearFavorites: state => {
      state.favorites = [];
    },
  },
});

export const { toggleFavorite, clearFavorites } = favoriteSlice.actions;
export default favoriteSlice.reducer;
