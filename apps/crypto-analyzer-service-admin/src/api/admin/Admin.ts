import { User } from "../user/User";

export type Admin = {
  createdAt: Date;
  id: string;
  role?: "Option1" | null;
  updatedAt: Date;
  user?: User | null;
};
