import * as common from "@nestjs/common";
import * as swagger from "@nestjs/swagger";
import { AiResultService } from "./aiResult.service";
import { AiResultControllerBase } from "./base/aiResult.controller.base";

@swagger.ApiTags("aiResults")
@common.Controller("aiResults")
export class AiResultController extends AiResultControllerBase {
  constructor(protected readonly service: AiResultService) {
    super(service);
  }
}
