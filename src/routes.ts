import { Router } from 'express';
import message from './message/message.routes';

const router = Router();

router.use('/message', message)

export default router;
