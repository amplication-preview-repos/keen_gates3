import { AiResultWhereInput } from "./AiResultWhereInput";
import { AiResultOrderByInput } from "./AiResultOrderByInput";

export type AiResultFindManyArgs = {
  where?: AiResultWhereInput;
  orderBy?: Array<AiResultOrderByInput>;
  skip?: number;
  take?: number;
};
