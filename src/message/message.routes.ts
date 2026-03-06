import { Router } from "express";
import controller from "./message.controller";

const router = Router();

router.post("/", controller.createMessage);

export default router;
