import * as graphql from "@nestjs/graphql";
import { AiResultResolverBase } from "./base/aiResult.resolver.base";
import { AiResult } from "./base/AiResult";
import { AiResultService } from "./aiResult.service";

@graphql.Resolver(() => AiResult)
export class AiResultResolver extends AiResultResolverBase {
  constructor(protected readonly service: AiResultService) {
    super(service);
  }
}
