import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";

export type NotificationCreateInput = {
  message?: string | null;
  seen?: boolean | null;
  user?: UserWhereUniqueInput | null;
};
