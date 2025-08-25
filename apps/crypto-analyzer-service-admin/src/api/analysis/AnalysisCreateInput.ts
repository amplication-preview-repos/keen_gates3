import { AiResultWhereUniqueInput } from "../aiResult/AiResultWhereUniqueInput";
import { AiResultCreateNestedManyWithoutAnalysesInput } from "./AiResultCreateNestedManyWithoutAnalysesInput";
import { ChannelWhereUniqueInput } from "../channel/ChannelWhereUniqueInput";
import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";

export type AnalysisCreateInput = {
  aiResult?: AiResultWhereUniqueInput | null;
  aiResults?: AiResultCreateNestedManyWithoutAnalysesInput;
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
