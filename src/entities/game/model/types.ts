import { ExtractResult } from "@shared/lib/types/types";

export type Game = {
  firstSeenAt: string;
  gameID: string;
  gameName: string;
  gameTypeID: string;
  platform: string;
  technology: string;
};

export type ApiGameResponse = {
  error_message: string;
  result: Game[];
  status: number;
};

export type Games = ExtractResult<ApiGameResponse>;
