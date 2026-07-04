import { GamesPage } from "@pages/GamePage";
import { Routes, Route } from "react-router";

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<GamesPage />} />
    </Routes>
  );
};
