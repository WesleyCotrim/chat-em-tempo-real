import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets'
import {Server, Socket} from 'socket.io'
import { ChatService } from './chat.service.js'

interface Mensagem {
  user: string
  message: string 
  timestamp: string 

}

@WebSocketGateway ({
  cors: {origin: '*'},
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server

  constructor(private readonly chatService: ChatService) {}

  handleConnection(client: Socket) {
      client.emit('historico', this.chatService.listar())
  }

  handleDisconnect(client: Socket) {
      console.log(`Cliente desconectado: ${client.id}`)
  }

  @SubscribeMessage('send_message')
  handleMessage(
    @MessageBody() payload: { entidade: string; nome: string; mensagem: string },
    ) {
    const nova = this.chatService.adicionar(payload.entidade, payload.nome, payload.mensagem)
    this.server.emit('new_message', nova)
  }
}