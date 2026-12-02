import { Injectable } from '@nestjs/common'

export interface Mensagem {
  id: number
  entidade: string
  nome: string
  mensagem: string
  texto: string
  dataHora: string
}

@Injectable()
export class ChatService {
  private historico: Mensagem[] = []
  private proximoId = 1

  adicionar(entidade: string, nome: string, mensagem: string): Mensagem {
    const nova: Mensagem = {
      id: this.proximoId++,
      entidade,
      nome,
      mensagem,
      texto: `${entidade} ${nome}: ${mensagem}`,
      dataHora: new Date().toISOString(),
    }
    this.historico.push(nova)
    return nova
  }

  listar(): Mensagem[] {
    return this.historico
  }
}