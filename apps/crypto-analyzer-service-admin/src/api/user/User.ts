import { Admin } from "../admin/Admin";
import { Analysis } from "../analysis/Analysis";
import { Notification } from "../notification/Notification";
import { JsonValue } from "type-fest";
import { Subscription } from "../subscription/Subscription";
import { Transaction } from "../transaction/Transaction";

export type User = {
  admins?: Array<Admin>;
  analyses?: Array<Analysis>;
  balance: number | null;
  createdAt: Date;
  email: string | null;
  firstName: string | null;
  id: string;
  isVip: boolean | null;
  lastName: string | null;
  notifications?: Array<Notification>;
  referralCode: string | null;
  roles: JsonValue;
  subscription?: Subscription | null;
  subscriptions?: Array<Subscription>;
  telegramId: string | null;
  transactions?: Array<Transaction>;
  updatedAt: Date;
  username: string;
};
