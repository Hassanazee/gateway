import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AppService {
  constructor(
    @Inject('SERVICENOW_SERVICE') private readonly servicenowClient: ClientProxy,
    @Inject('USER_SERVICE') private readonly userClient: ClientProxy,
  ) {}

  async getServiceNowComplaints(msisdn: string) {
    return await firstValueFrom(
      this.servicenowClient.send({ cmd: 'get_servicenow_complaints' }, msisdn),
    );
  }
  

  async getUserProfile(userId: string) {
    return await firstValueFrom(
      this.userClient.send({ cmd: 'get_user_profile' }, userId),
    );
  }
}
