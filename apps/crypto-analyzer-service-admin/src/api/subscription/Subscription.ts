import { Channel } from "../channel/Channel";
import { User } from "../user/User";

export type Subscription = {
  active: boolean | null;
  channel?: Channel | null;
  createdAt: Date;
  endDate: Date | null;
  id: string;
  startDate: Date | null;
  subscriptionType?: "Option1" | null;
  updatedAt: Date;
  user?: User | null;
  users?: Array<User>;
};
