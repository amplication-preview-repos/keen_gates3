import { Analysis } from "../analysis/Analysis";
import { Subscription } from "../subscription/Subscription";

export type Channel = {
  analyses?: Array<Analysis>;
  createdAt: Date;
  id: string;
  isVip: boolean | null;
  subscriptions?: Array<Subscription>;
  telegramId: string | null;
  title: string | null;
  typeField?: "Option1" | null;
  updatedAt: Date;
};
