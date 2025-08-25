import { AnalysisUpdateManyWithoutChannelsInput } from "./AnalysisUpdateManyWithoutChannelsInput";
import { SubscriptionUpdateManyWithoutChannelsInput } from "./SubscriptionUpdateManyWithoutChannelsInput";

export type ChannelUpdateInput = {
  analyses?: AnalysisUpdateManyWithoutChannelsInput;
  isVip?: boolean | null;
  subscriptions?: SubscriptionUpdateManyWithoutChannelsInput;
  telegramId?: string | null;
  title?: string | null;
  typeField?: "Option1" | null;
};
