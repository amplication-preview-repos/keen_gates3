import { BooleanNullableFilter } from "../../util/BooleanNullableFilter";
import { ChannelWhereUniqueInput } from "../channel/ChannelWhereUniqueInput";
import { DateTimeNullableFilter } from "../../util/DateTimeNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";
import { UserListRelationFilter } from "../user/UserListRelationFilter";

export type SubscriptionWhereInput = {
  active?: BooleanNullableFilter;
  channel?: ChannelWhereUniqueInput;
  endDate?: DateTimeNullableFilter;
  id?: StringFilter;
  startDate?: DateTimeNullableFilter;
  subscriptionType?: "Option1";
  user?: UserWhereUniqueInput;
  users?: UserListRelationFilter;
};
