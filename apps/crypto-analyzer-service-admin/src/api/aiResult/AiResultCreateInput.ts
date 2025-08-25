import { AnalysisCreateNestedManyWithoutAiResultsInput } from "./AnalysisCreateNestedManyWithoutAiResultsInput";
import { AnalysisWhereUniqueInput } from "../analysis/AnalysisWhereUniqueInput";

export type AiResultCreateInput = {
  analyses?: AnalysisCreateNestedManyWithoutAiResultsInput;
  analysis?: AnalysisWhereUniqueInput | null;
  confidence?: number | null;
  prompt?: string | null;
  response?: string | null;
};
