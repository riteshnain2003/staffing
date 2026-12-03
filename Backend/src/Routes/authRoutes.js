import { Router } from 'express';
import { login,registerFirstAdmin } from '../Controller/authController.js';

const router = Router();

router.post('/login', login);
router.post('/setupadmin', registerFirstAdmin);

export default router;