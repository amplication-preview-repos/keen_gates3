import { AnalysisUpdateManyWithoutAiResultsInput } from "./AnalysisUpdateManyWithoutAiResultsInput";
import { AnalysisWhereUniqueInput } from "../analysis/AnalysisWhereUniqueInput";

export type AiResultUpdateInput = {
  analyses?: AnalysisUpdateManyWithoutAiResultsInput;
  analysis?: AnalysisWhereUniqueInput | null;
  confidence?: number | null;
  prompt?: string | null;
  response?: string | null;
};
