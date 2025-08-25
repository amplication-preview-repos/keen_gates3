import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";

export type TransactionUpdateInput = {
  amount?: number | null;
  currency?: string | null;
  status?: "Option1" | null;
  transactionId?: string | null;
  transactionType?: "Option1" | null;
  user?: UserWhereUniqueInput | null;
};
