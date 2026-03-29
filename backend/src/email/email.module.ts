import { Module } from '@nestjs/common';
import { EmailService } from './email.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule], // Import ConfigModule to use ConfigService
  providers: [EmailService],
  exports: [EmailService], // Export EmailService so it can be injected into other modules
})
export class EmailModule {}
