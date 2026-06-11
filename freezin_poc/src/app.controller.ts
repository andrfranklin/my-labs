import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  instantProcessTask(): string {
    return this.appService.instantProcessTask();
  }

  @Get('blocking')
  async longProcessTask(): Promise<string> {
    return this.appService.longProcessTask();
  }

  @Get('non-blocking')
  async nonBlockingTask(): Promise<string> {
    return this.appService.nonBlockingTask();
  }
}
