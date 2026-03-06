import { Request, Response } from "express";
import service from "./message.service";

/**
 * Creates a new message based on the request body.
 * @param req The Express request object.
 * @param res The Express response object.
 */
const createMessage = async (req: Request, res: Response) => {
  const { message } = req.body;
  return res.json(await service.createMessage({ message }));
};

export default {
  createMessage,
};
