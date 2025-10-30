import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { KeycloakConnectModule, AuthGuard, RoleGuard } from 'nest-keycloak-connect';
import { APP_GUARD } from '@nestjs/core';
import { keycloakConfig } from './keycloak/keycloak.config';

@Module({
  imports: [
    // Register microservices clients
    ClientsModule.register([
      {
        name: 'SERVICENOW_SERVICE',
        transport: Transport.TCP,
        options: { host: 'localhost', port: 4010 },
      },
      {
        name: 'USER_SERVICE',
        transport: Transport.TCP,
        options: { host: 'localhost', port: 4020 },
      },
    ]),

    // 🔐 Keycloak integration
    KeycloakConnectModule.register(keycloakConfig),
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // 👇 Global authentication and role guards
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RoleGuard,
    },
  ],
})
export class AppModule {}
