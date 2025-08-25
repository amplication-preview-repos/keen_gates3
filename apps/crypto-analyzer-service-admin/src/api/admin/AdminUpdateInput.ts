import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";

export type AdminUpdateInput = {
  role?: "Option1" | null;
  user?: UserWhereUniqueInput | null;
};
