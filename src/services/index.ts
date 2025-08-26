import path from "node:path";
import { Called, Person } from "../types/Called";
import { readFileSync, writeFileSync } from "node:fs";

const filePath: string = "src/db/data.json";
const data = JSON.parse(readFileSync(filePath, "utf8"));

export default {

  createCalled: async (c: Called) => { // Criar Chamados
    await data.calleds.push(c);
    writeFileSync(filePath, JSON.stringify(data));
  },

  createPerson: async (p: Person) => { // Criar Person
  await data.persons.push(p);
  writeFileSync(filePath, JSON.stringify(data));
},

  editCall: (idCall: string, idTechnical: string, info: Called[]) => { // editar chamado

  },

  initiateCall: (idCall: string, idTechnical: string) => { // Iniciar um chamado

  },

  pauseCall: (idCall: string, idTechnical: string) => { // pausar um chamado

  },

  endCall: (idCall: string, idTechnical: string) => { // encerrar um chamado

  },

  uninitiatedCalls: (): Promise<Called[]> => { // listar Chamados não iniciados
    return data
  },

  calledInsiders: (): Promise<Called[]> => { // listar Chamados iniciados
    return data;
  },

  closedCalls: async (id: string): Promise<Called[]> => { // listar Chamados encerrados
    return data;
  },


  // Function for converte millisecond in date
  convertMillisecondToDate: (second: number) => new Date(second).toLocaleString("pt-BR").split(", ")[0],
  // Function for converte date in millisecond
  convertDateToMillisecond: (date: string) => new Date(date).getTime()

};
