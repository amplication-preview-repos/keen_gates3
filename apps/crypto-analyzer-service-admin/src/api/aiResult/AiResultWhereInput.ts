import { AnalysisListRelationFilter } from "../analysis/AnalysisListRelationFilter";
import { AnalysisWhereUniqueInput } from "../analysis/AnalysisWhereUniqueInput";
import { FloatNullableFilter } from "../../util/FloatNullableFilter";
import { StringFilter } from "../../util/StringFilter";
import { StringNullableFilter } from "../../util/StringNullableFilter";

export type AiResultWhereInput = {
  analyses?: AnalysisListRelationFilter;
  analysis?: AnalysisWhereUniqueInput;
  confidence?: FloatNullableFilter;
  id?: StringFilter;
  prompt?: StringNullableFilter;
  response?: StringNullableFilter;
};
