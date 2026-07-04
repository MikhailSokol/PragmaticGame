export { GameFilter } from "./ui/GameFilter";

export {
  setSearch,
  setGameTypeID,
  setInputValue,
  increaseVisibleCount,
  gameFiltersReducer,
} from "./model/slice";

export {
  selectSearch,
  selectGameTypeID,
  selectInputSearch,
  selectVisibleCount,
} from "./model/selectors";

export { useSyncFiltersWithUrl } from "./model/useSyncFiltersWithUrl";

export { DEFAUILT_ID, PARAMS_GAME_TYPE_ID, PARAMS_SEARCH } from "./model/constants";