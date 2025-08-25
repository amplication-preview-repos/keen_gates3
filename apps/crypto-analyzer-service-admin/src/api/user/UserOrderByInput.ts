import { SortOrder } from "../../util/SortOrder";

export type UserOrderByInput = {
  balance?: SortOrder;
  createdAt?: SortOrder;
  email?: SortOrder;
  firstName?: SortOrder;
  id?: SortOrder;
  isVip?: SortOrder;
  lastName?: SortOrder;
  password?: SortOrder;
  referralCode?: SortOrder;
  roles?: SortOrder;
  subscriptionId?: SortOrder;
  telegramId?: SortOrder;
  updatedAt?: SortOrder;
  username?: SortOrder;
};
