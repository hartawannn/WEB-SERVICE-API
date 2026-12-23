import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DestinasiModule } from './destinasi/destinasi.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { UlasanModule } from './ulasan/ulasan.module.js';
import { AuthModule } from './auth/auth.module.js';


@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
       sortSchema: true,
    }),
    DestinasiModule,
    PrismaModule,
    UlasanModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
