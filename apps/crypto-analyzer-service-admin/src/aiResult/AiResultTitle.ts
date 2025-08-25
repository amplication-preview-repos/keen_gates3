import { AiResult as TAiResult } from "../api/aiResult/AiResult";

export const AIRESULT_TITLE_FIELD = "id";

export const AiResultTitle = (record: TAiResult): string => {
  return record.id?.toString() || String(record.id);
};
