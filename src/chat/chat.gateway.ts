import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets'
import { timestamp } from 'rxjs'
import {Server, Socket} from 'socket.io'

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

  private historico: Mensagem[] = []

  handleConnection(client: Socket) {
      console.log(`Cliente conectado: ${client.id}`)
      client.emit('histótico', this.historico)
  }

  handleDisconnect(client: Socket) {
      console.log(`Cliente desconectado: ${client.id}`)
  }

  @SubscribeMessage('send_message')
  handleMessage(
    @MessageBody() payload: {user: string; message: string}
  ) {
    const novaMensagem: Mensagem = {
      ...payload,
      timestamp: new Date().toISOString()
    }

    this.historico.push(novaMensagem)
    console.log(this.historico)
    this.server.emit('new_message', novaMensagem)
  }
}