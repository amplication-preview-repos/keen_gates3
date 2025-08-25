import { AiResultWhereUniqueInput } from "../aiResult/AiResultWhereUniqueInput";
import { AiResultListRelationFilter } from "../aiResult/AiResultListRelationFilter";
import { FloatNullableFilter } from "../../util/FloatNullableFilter";
import { ChannelWhereUniqueInput } from "../channel/ChannelWhereUniqueInput";
import { StringNullableFilter } from "../../util/StringNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { UserWhereUniqueInput } from "../user/UserWhereUniqueInput";

export type AnalysisWhereInput = {
  aiResult?: AiResultWhereUniqueInput;
  aiResults?: AiResultListRelationFilter;
  aiScore?: FloatNullableFilter;
  channel?: ChannelWhereUniqueInput;
  coin?: StringNullableFilter;
  id?: StringFilter;
  marketVolume?: FloatNullableFilter;
  resistanceZone?: StringNullableFilter;
  supportZone?: StringNullableFilter;
  text?: StringNullableFilter;
  typeField?: "Option1";
  user?: UserWhereUniqueInput;
};
