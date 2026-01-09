import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Favorite } from './favorites.types';

interface FavoritesState {
  items: Favorite[];
}

const initialState: FavoritesState = {
  items: [],
};

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite(state, action: PayloadAction<Favorite>) {
      const exists = state.items.find(item => item.businessId === action.payload.businessId);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFavorite(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.businessId !== action.payload);
    },
    toggleFavorite(state, action: PayloadAction<Favorite>) {
      const index = state.items.findIndex(item => item.businessId === action.payload.businessId);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(action.payload);
      }
    },
    setFavorites(state, action: PayloadAction<Favorite[]>) {
      state.items = action.payload;
    },
  },
});

export const { addFavorite, removeFavorite, toggleFavorite, setFavorites } = favoritesSlice.actions;
export default favoritesSlice.reducer;


