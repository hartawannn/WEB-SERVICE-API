
import { Module } from '@nestjs/common';
import { DestinasiResolver } from './destinasi.resolver.js';
import { DestinasiController } from './destinasi.controller.js';
import { DestinasiService } from './destinasi.service.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [AuthModule],
  controllers: [DestinasiController],
  providers: [DestinasiResolver, DestinasiService],
})
export class DestinasiModule {}
