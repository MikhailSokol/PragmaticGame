import styles from "./styles.module.scss";

import SvgLogo from "@shared/ui/Icons/SvgLogo";

import { GameCard } from "@entities/game";

import { GameFilter } from "@features/GameFilter";
import { GameSearch } from "@features/GameSearch";

import { useGamesGrid } from "../model/useGamesGrid";
import { MAX_COLUMNS } from "../model/constants";

export const GamesGrid = () => {
  const {
    isLoading,
    types,
    filter,
    searchInput,
    visibleGames,
    filteredGames,
    loadMoreRef,
    onFilterChange,
    onInputChange,
    onSearch,
  } = useGamesGrid();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <section className={styles.grid}>
      <div className={styles.grid_header}>
        <GameFilter value={filter} onChange={onFilterChange} types={types} />

        <GameSearch value={searchInput} onChange={onInputChange} onClick={onSearch} />
      </div>

      <p className={styles.grid__title}>
        <SvgLogo />
        <span>Pragmatic play</span>
      </p>

      {visibleGames?.length === 0 ? (
        <div className={styles.grid__empty}>No games found</div>
      ) : (
        <>
          <div
            className={`${styles.grid_items} ${
              filteredGames.length < MAX_COLUMNS ? styles.grid_items_small : ""
            }`}
          >
            {visibleGames?.map((game) => (
              <GameCard key={game.gameID} game={game} />
            ))}
          </div>

          <div ref={loadMoreRef} className={styles.sentinel} />
        </>
      )}
    </section>
  );
};
