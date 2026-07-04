import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import { selectGameTypeID, selectSearch } from "./selectors";

import { setGameTypeID, setInputValue, setSearch } from "./slice";
import { DEFAUILT_ID, PARAMS_SEARCH, PARAMS_GAME_TYPE_ID } from "./constants";

export const useSyncFiltersWithUrl = () => {
  const dispatch = useDispatch();

  const search = useSelector(selectSearch);
  const gameTypeID = useSelector(selectGameTypeID);

  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const urlSearch = searchParams.get(PARAMS_SEARCH);
    const urlGameType = searchParams.get(PARAMS_GAME_TYPE_ID);

    if (urlSearch) {
      dispatch(setInputValue(urlSearch));
      dispatch(setSearch());
    }

    if (urlGameType) {
      dispatch(setGameTypeID(urlGameType));
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();

    if (search.trim()) {
      params.set(PARAMS_SEARCH, search);
    }

    if (gameTypeID && gameTypeID !== DEFAUILT_ID) {
      params.set(PARAMS_GAME_TYPE_ID, gameTypeID);
    }

    setSearchParams(params, {
      replace: true,
    });
  }, [search, gameTypeID, setSearchParams]);
};
