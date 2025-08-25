import { ChannelWhereUniqueInput } from "../channel/ChannelWhereUniqueInput";
import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";
import { UserCreateNestedManyWithoutSubscriptionsInput } from "./UserCreateNestedManyWithoutSubscriptionsInput";

export type SubscriptionCreateInput = {
  active?: boolean | null;
  channel?: ChannelWhereUniqueInput | null;
  endDate?: Date | null;
  startDate?: Date | null;
  subscriptionType?: "Option1" | null;
  user?: UserWhereUniqueInput | null;
  users?: UserCreateNestedManyWithoutSubscriptionsInput;
};
