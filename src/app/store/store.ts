import { baseApi } from "@shared/api";
import { configureStore } from "@reduxjs/toolkit";
import {gameFiltersReducer} from "@features/GameFilter";

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    gameFilters: gameFiltersReducer,
  },
  middleware: (gDM) => gDM().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
