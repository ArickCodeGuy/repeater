import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('health')
@Controller('ping')
export class PingController {
  @Get()
  @ApiOkResponse({ schema: { example: 'pong' } })
  ping(): string {
    return 'pong';
  }
}
