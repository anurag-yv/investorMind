import { Router } from 'express';
import { researchController } from '../controllers/researchController.js';

const router = Router();

router.post('/research', researchController);

export default router;