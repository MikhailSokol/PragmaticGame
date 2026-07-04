import { useState } from "react";
import { Game } from "../model/types";
import styles from "./styles.module.scss";

export const GameCard = ({ game }: { game: Game }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={styles.card}>
      {!loaded && <div className={styles.card__loader}>Loading...</div>}
      <img
        src={`https://bsw-dk1.pragmaticplay.net/game_pic/square/200/${game.gameID}.png`}
        alt={game.gameName}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
      <div className={styles.card_title}>{game.gameName}</div>
    </div>
  );
};
