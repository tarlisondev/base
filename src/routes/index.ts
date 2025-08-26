import { Router } from "express";
import controller from "../controllers";

const router = Router();

router
    .post('/create/called', controller.createCalled)
    .post('/create/person', controller.createPerson)

    
    .put('/update/called/:id', controller.updateCalled)


export default router;
