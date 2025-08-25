import { SortOrder } from "../../util/SortOrder";

export type AnalysisOrderByInput = {
  aiResultId?: SortOrder;
  aiScore?: SortOrder;
  channelId?: SortOrder;
  coin?: SortOrder;
  createdAt?: SortOrder;
  id?: SortOrder;
  marketVolume?: SortOrder;
  resistanceZone?: SortOrder;
  supportZone?: SortOrder;
  text?: SortOrder;
  typeField?: SortOrder;
  updatedAt?: SortOrder;
  userId?: SortOrder;
};
