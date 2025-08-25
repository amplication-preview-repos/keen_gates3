import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";

export type AdminCreateInput = {
  role?: "Option1" | null;
  user?: UserWhereUniqueInput | null;
};
