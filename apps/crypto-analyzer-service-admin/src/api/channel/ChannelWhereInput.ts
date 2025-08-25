import { AnalysisListRelationFilter } from "../analysis/AnalysisListRelationFilter";
import { StringFilter } from "../../util/StringFilter";
import { BooleanNullableFilter } from "../../util/BooleanNullableFilter";
import { SubscriptionListRelationFilter } from "../subscription/SubscriptionListRelationFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";

export type ChannelWhereInput = {
  analyses?: AnalysisListRelationFilter;
  id?: StringFilter;
  isVip?: BooleanNullableFilter;
  subscriptions?: SubscriptionListRelationFilter;
  telegramId?: StringNullableFilter;
  title?: StringNullableFilter;
  typeField?: "Option1";
};
