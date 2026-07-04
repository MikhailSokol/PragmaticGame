import { useSyncFiltersWithUrl } from "@features/GameFilter";
import { GamesGrid } from "@widgets/gamesGrid";

export const GamesPage = () => {
  useSyncFiltersWithUrl();
  return <GamesGrid />;
};
