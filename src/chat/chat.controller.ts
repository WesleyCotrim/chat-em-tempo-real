import { Controller, Get } from '@nestjs/common'
import { ChatService } from './chat.service.js'

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Get('historico')
  historico() {
    return this.chatService.listar()
  }
}