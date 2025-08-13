import { Request, Response } from "express";
import exampleService from "../services/example.service";

export default {
  getMessage: (req: Request, res: Response) => {
    const message = exampleService.getWelcomeMessage();
    res.json({ message });
  },
};
