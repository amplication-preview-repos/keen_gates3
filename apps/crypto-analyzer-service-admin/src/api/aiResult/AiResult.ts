import { Analysis } from "../analysis/Analysis";

export type AiResult = {
  analyses?: Array<Analysis>;
  analysis?: Analysis | null;
  confidence: number | null;
  createdAt: Date;
  id: string;
  prompt: string | null;
  response: string | null;
  updatedAt: Date;
};
