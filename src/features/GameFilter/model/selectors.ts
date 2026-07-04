import { RootState } from "@app/store/store";

export const selectSearch = (state: RootState) => state.gameFilters.search;

export const selectInputSearch = (state: RootState) => state.gameFilters.inputValue;

export const selectGameTypeID = (state: RootState) => state.gameFilters.gameTypeID;

export const selectVisibleCount = (state: RootState) => state.gameFilters.visibleCount;
