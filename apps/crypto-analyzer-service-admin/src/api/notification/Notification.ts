import { User } from "../user/User";

export type Notification = {
  createdAt: Date;
  id: string;
  message: string | null;
  seen: boolean | null;
  updatedAt: Date;
  user?: User | null;
};
