import { User } from "../user/User";

export type Transaction = {
  amount: number | null;
  createdAt: Date;
  currency: string | null;
  id: string;
  status?: "Option1" | null;
  transactionId: string | null;
  transactionType?: "Option1" | null;
  updatedAt: Date;
  user?: User | null;
};
