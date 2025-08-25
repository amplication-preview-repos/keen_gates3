import { AdminListRelationFilter } from "../admin/AdminListRelationFilter";
import { AnalysisListRelationFilter } from "../analysis/AnalysisListRelationFilter";
import { FloatNullableFilter } from "../../util/FloatNullableFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { BooleanNullableFilter } from "../../util/BooleanNullableFilter";
import { NotificationListRelationFilter } from "../notification/NotificationListRelationFilter";
import { SubscriptionWhereUniqueInput } from "../subscription/SubscriptionWhereUniqueInput";
import { SubscriptionListRelationFilter } from "../subscription/SubscriptionListRelationFilter";
import { TransactionListRelationFilter } from "../transaction/TransactionListRelationFilter";

export type UserWhereInput = {
  admins?: AdminListRelationFilter;
  analyses?: AnalysisListRelationFilter;
  balance?: FloatNullableFilter;
  email?: StringNullableFilter;
  firstName?: StringNullableFilter;
  id?: StringFilter;
  isVip?: BooleanNullableFilter;
  lastName?: StringNullableFilter;
  notifications?: NotificationListRelationFilter;
  referralCode?: StringNullableFilter;
  subscription?: SubscriptionWhereUniqueInput;
  subscriptions?: SubscriptionListRelationFilter;
  telegramId?: StringNullableFilter;
  transactions?: TransactionListRelationFilter;
  username?: StringFilter;
};
