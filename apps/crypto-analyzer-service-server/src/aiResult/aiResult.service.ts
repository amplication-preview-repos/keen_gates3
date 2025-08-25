import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { AiResultServiceBase } from "./base/aiResult.service.base";

@Injectable()
export class AiResultService extends AiResultServiceBase {
  constructor(protected readonly prisma: PrismaService) {
    super(prisma);
  }
}
