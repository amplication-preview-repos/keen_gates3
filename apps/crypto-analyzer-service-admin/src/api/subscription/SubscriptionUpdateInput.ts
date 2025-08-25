import { ChannelWhereUniqueInput } from "../channel/ChannelWhereUniqueInput";
import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";
import { UserUpdateManyWithoutSubscriptionsInput } from "./UserUpdateManyWithoutSubscriptionsInput";

export type SubscriptionUpdateInput = {
  active?: boolean | null;
  channel?: ChannelWhereUniqueInput | null;
  endDate?: Date | null;
  startDate?: Date | null;
  subscriptionType?: "Option1" | null;
  user?: UserWhereUniqueInput | null;
  users?: UserUpdateManyWithoutSubscriptionsInput;
};
