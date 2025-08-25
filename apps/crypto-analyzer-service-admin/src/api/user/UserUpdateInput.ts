import { AdminUpdateManyWithoutUsersInput } from "./AdminUpdateManyWithoutUsersInput";
import { AnalysisUpdateManyWithoutUsersInput } from "./AnalysisUpdateManyWithoutUsersInput";
import { NotificationUpdateManyWithoutUsersInput } from "./NotificationUpdateManyWithoutUsersInput";
import { InputJsonValue } from "../../types";
import { SubscriptionWhereUniqueInput } from "../subscription/SubscriptionWhereUniqueInput";
import { SubscriptionUpdateManyWithoutUsersInput } from "./SubscriptionUpdateManyWithoutUsersInput";
import { TransactionUpdateManyWithoutUsersInput } from "./TransactionUpdateManyWithoutUsersInput";

export type UserUpdateInput = {
  admins?: AdminUpdateManyWithoutUsersInput;
  analyses?: AnalysisUpdateManyWithoutUsersInput;
  balance?: number | null;
  email?: string | null;
  firstName?: string | null;
  isVip?: boolean | null;
  lastName?: string | null;
  notifications?: NotificationUpdateManyWithoutUsersInput;
  password?: string;
  referralCode?: string | null;
  roles?: InputJsonValue;
  subscription?: SubscriptionWhereUniqueInput | null;
  subscriptions?: SubscriptionUpdateManyWithoutUsersInput;
  telegramId?: string | null;
  transactions?: TransactionUpdateManyWithoutUsersInput;
  username?: string;
};
