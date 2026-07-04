import { MAX_COLUMNS } from "@widgets/gamesGrid";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { DEFAUILT_ID } from "./constants";

type GameFiltersState = {
  search: string;
  gameTypeID: string;
  visibleCount: number;
  inputValue: string;
};

const initialState: GameFiltersState = {
  search: "",
  inputValue: "",
  gameTypeID: DEFAUILT_ID,
  visibleCount: MAX_COLUMNS,
};

export const gameFiltersSlice = createSlice({
  name: "gameFilters",
  initialState,
  reducers: {
    setSearch(state) {
      state.search = state.inputValue;
    },
    setInputValue(state, action: PayloadAction<string>) {
      if (!action.payload) {
        state.search = "";
      }
      state.inputValue = action.payload;
    },
    setGameTypeID(state, action: PayloadAction<string>) {
      state.gameTypeID = action.payload;
    },
    increaseVisibleCount(state) {
      state.visibleCount += MAX_COLUMNS;
    },
    resetFilters(state) {
      state.search = "";
      state.gameTypeID = DEFAUILT_ID;
      state.visibleCount = MAX_COLUMNS;
    },
  },
});

export const { setSearch, setGameTypeID, increaseVisibleCount, resetFilters, setInputValue } =
  gameFiltersSlice.actions;

export const gameFiltersReducer = gameFiltersSlice.reducer;
