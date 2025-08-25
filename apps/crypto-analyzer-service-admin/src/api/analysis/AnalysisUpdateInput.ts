import { AiResultWhereUniqueInput } from "../aiResult/AiResultWhereUniqueInput";
import { AiResultUpdateManyWithoutAnalysesInput } from "./AiResultUpdateManyWithoutAnalysesInput";
import { ChannelWhereUniqueInput } from "../channel/ChannelWhereUniqueInput";
import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";

export type AnalysisUpdateInput = {
  aiResult?: AiResultWhereUniqueInput | null;
  aiResults?: AiResultUpdateManyWithoutAnalysesInput;
  aiScore?: number | null;
  channel?: ChannelWhereUniqueInput | null;
  coin?: string | null;
  marketVolume?: number | null;
  resistanceZone?: string | null;
  supportZone?: string | null;
  text?: string | null;
  typeField?: "Option1" | null;
  user?: UserWhereUniqueInput | null;
};
