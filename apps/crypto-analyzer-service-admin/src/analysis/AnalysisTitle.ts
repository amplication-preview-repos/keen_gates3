import { Analysis as TAnalysis } from "../api/analysis/Analysis";

export const ANALYSIS_TITLE_FIELD = "coin";

export const AnalysisTitle = (record: TAnalysis): string => {
  return record.coin?.toString() || String(record.id);
};
