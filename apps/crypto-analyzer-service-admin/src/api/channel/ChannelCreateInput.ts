import { AnalysisCreateNestedManyWithoutChannelsInput } from "./AnalysisCreateNestedManyWithoutChannelsInput";
import { SubscriptionCreateNestedManyWithoutChannelsInput } from "./SubscriptionCreateNestedManyWithoutChannelsInput";

export type ChannelCreateInput = {
  analyses?: AnalysisCreateNestedManyWithoutChannelsInput;
  isVip?: boolean | null;
  subscriptions?: SubscriptionCreateNestedManyWithoutChannelsInput;
  telegramId?: string | null;
  title?: string | null;
  typeField?: "Option1" | null;
};
