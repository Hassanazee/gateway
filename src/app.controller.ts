import { Controller, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';
import { Public, Roles } from 'nest-keycloak-connect';

@Controller('api')
export class AppController {
  constructor(private readonly appService: AppService) {}

  // 🔓 Public route (no Keycloak token needed)
  @Public()
  @Get('health')
  getHealth() {
    return { status: 'Gateway is running' };
  }

  // 🔒 Secure route (requires token with "user" role)
  @Roles({ roles: ['user'] })
  @Get('servicenow')
  async getComplaints(@Query('msisdn') msisdn: string) {
    return await this.appService.getServiceNowComplaints(msisdn);
  }
}
