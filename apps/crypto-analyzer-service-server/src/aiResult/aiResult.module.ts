import { Module } from "@nestjs/common";
import { AiResultModuleBase } from "./base/aiResult.module.base";
import { AiResultService } from "./aiResult.service";
import { AiResultController } from "./aiResult.controller";
import { AiResultResolver } from "./aiResult.resolver";

@Module({
  imports: [AiResultModuleBase],
  controllers: [AiResultController],
  providers: [AiResultService, AiResultResolver],
  exports: [AiResultService],
})
export class AiResultModule {}
