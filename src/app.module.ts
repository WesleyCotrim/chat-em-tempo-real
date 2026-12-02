import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ChatModules } from './chat/chat.modules.js';

@Module({
  imports: [ChatModules],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
