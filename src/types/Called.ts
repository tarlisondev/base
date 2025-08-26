
export type Called = {
    id: string
    enterprise: string           // Empresa
    responsible: string          // Responsavel chamado
    contact: string              // Contato chamado
    description: string          // Descrição do serviço
    status: StatusCalled             // codição do chamado
    idTechnical: string | null   // id do tecnico
    idAssistant: string | null   // id do auxiliar
    createAt: string,            // Data de criação
    updateAt: string             // Dat de atualização
}

export type Person = {
    id: string 
    name: string                 // Nome
    unique: string               // Cpf
    position: Position 
    contact: string         // Cargo
    createAt: string             // Data de criação
    updateAt: string             // Dat de atualização

}

export enum StatusCalled {
    notStarted = 1,
    started = 2,
    finalized = 3
}

export enum Position {
    technical = 1,
    assistant = 2
}