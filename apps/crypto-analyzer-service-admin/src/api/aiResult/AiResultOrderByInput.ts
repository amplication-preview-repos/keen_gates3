import { SortOrder } from "../../util/SortOrder";

export type AiResultOrderByInput = {
  analysisId?: SortOrder;
  confidence?: SortOrder;
  createdAt?: SortOrder;
  id?: SortOrder;
  prompt?: SortOrder;
  response?: SortOrder;
  updatedAt?: SortOrder;
};
