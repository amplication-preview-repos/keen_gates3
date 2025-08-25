import { AdminCreateNestedManyWithoutUsersInput } from "./AdminCreateNestedManyWithoutUsersInput";
import { AnalysisCreateNestedManyWithoutUsersInput } from "./AnalysisCreateNestedManyWithoutUsersInput";
import { NotificationCreateNestedManyWithoutUsersInput } from "./NotificationCreateNestedManyWithoutUsersInput";
import { InputJsonValue } from "../../types";
import { SubscriptionWhereUniqueInput } from "../subscription/SubscriptionWhereUniqueInput";
import { SubscriptionCreateNestedManyWithoutUsersInput } from "./SubscriptionCreateNestedManyWithoutUsersInput";
import { TransactionCreateNestedManyWithoutUsersInput } from "./TransactionCreateNestedManyWithoutUsersInput";

export type UserCreateInput = {
  admins?: AdminCreateNestedManyWithoutUsersInput;
  analyses?: AnalysisCreateNestedManyWithoutUsersInput;
  balance?: number | null;
  email?: string | null;
  firstName?: string | null;
  isVip?: boolean | null;
  lastName?: string | null;
  notifications?: NotificationCreateNestedManyWithoutUsersInput;
  password: string;
  referralCode?: string | null;
  roles: InputJsonValue;
  subscription?: SubscriptionWhereUniqueInput | null;
  subscriptions?: SubscriptionCreateNestedManyWithoutUsersInput;
  telegramId?: string | null;
  transactions?: TransactionCreateNestedManyWithoutUsersInput;
  username: string;
};
