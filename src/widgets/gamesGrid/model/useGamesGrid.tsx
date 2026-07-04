import { useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";

import { useGetGamesQuery } from "@entities/game";
import { useInfiniteScroll } from "@shared/lib";

import {
  selectGameTypeID,
  selectInputSearch,
  selectSearch,
  selectVisibleCount,
} from "@features/GameFilter";

import {
  increaseVisibleCount,
  setGameTypeID,
  setInputValue,
  setSearch,
} from "@features/GameFilter";
import { DEFAUILT_ID } from "@features/GameFilter";

export const useGamesGrid = () => {
  const dispatch = useDispatch();

  const { data = [], isLoading } = useGetGamesQuery();

  const search = useSelector(selectSearch);
  const searchInput = useSelector(selectInputSearch);
  const filter = useSelector(selectGameTypeID);
  const visibleCount = useSelector(selectVisibleCount);

  const loadMoreRef = useRef<HTMLDivElement>(null);

  const types = useMemo(() => [...new Set(data.map((g) => g.gameTypeID))], [data]);

  const filteredGames = useMemo(() => {
    return data
      .filter((g) => g.gameName.toLowerCase().includes(search.toLowerCase()))
      .filter((g) => (filter && filter !== DEFAUILT_ID ? g.gameTypeID === filter : true));
  }, [data, search, filter]);

  const visibleGames = useMemo(
    () => filteredGames.slice(0, visibleCount),
    [filteredGames, visibleCount]
  );

  const hasMore = visibleCount < filteredGames.length;

  useInfiniteScroll(loadMoreRef, () => dispatch(increaseVisibleCount()), hasMore);

  return {
    isLoading,
    types,
    filter,
    searchInput,
    visibleGames,
    filteredGames,
    loadMoreRef,
    onFilterChange: (value: string) => dispatch(setGameTypeID(value)),
    onInputChange: (value: string) => dispatch(setInputValue(value)),
    onSearch: () => dispatch(setSearch()),
  };
};
