import { AiResult } from "../aiResult/AiResult";
import { Channel } from "../channel/Channel";
import { User } from "../user/User";

export type Analysis = {
  aiResult?: AiResult | null;
  aiResults?: Array<AiResult>;
  aiScore: number | null;
  channel?: Channel | null;
  coin: string | null;
  createdAt: Date;
  id: string;
  marketVolume: number | null;
  resistanceZone: string | null;
  supportZone: string | null;
  text: string | null;
  typeField?: "Option1" | null;
  updatedAt: Date;
  user?: User | null;
};
