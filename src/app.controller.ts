import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('api')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('servicenow')
  async getComplaints(@Query('msisdn') msisdn: string) {
    return await this.appService.getServiceNowComplaints(msisdn);
  }

}

