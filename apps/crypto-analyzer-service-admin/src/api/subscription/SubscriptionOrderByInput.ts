import { SortOrder } from "../../util/SortOrder";

export type SubscriptionOrderByInput = {
  active?: SortOrder;
  channelId?: SortOrder;
  createdAt?: SortOrder;
  endDate?: SortOrder;
  id?: SortOrder;
  startDate?: SortOrder;
  subscriptionType?: SortOrder;
  updatedAt?: SortOrder;
  userId?: SortOrder;
};
