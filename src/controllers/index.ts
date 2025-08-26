import { Request, Response } from "express";
import { v4 as uuidv4 } from 'uuid';
import service from "../services";
import { Called, Person, Position, StatusCalled } from "../types/Called";

export default {

  createCalled: async (req: Request, res: Response) => {
    const called: Called = {
      id: uuidv4(),
      enterprise: req.body.enterprise,
      responsible: req.body.responsible,
      contact: req.body.contact,
      description: req.body.description,
      status: StatusCalled.notStarted,
      idTechnical: null,
      idAssistant: null,
      createAt: service.convertMillisecondToDate(Date.now()),
      updateAt: service.convertMillisecondToDate(Date.now())
    }

    return res.status(201).json({ data: await service.createCalled(called) });
  },

  createPerson: async (req: Request, res: Response) => {
  const person: Person = {
    id: uuidv4(),
    name: req.body.name,
    unique: req.body.unique,
    position: Position.technical,
    contact: req.body.contact,
    createAt: service.convertMillisecondToDate(Date.now()),
    updateAt: service.convertMillisecondToDate(Date.now())
  }
  return res.status(201).json({ data: await service.createPerson(person) });
},

  updateCalled: (req: Request, res: Response) => {

  }


};
