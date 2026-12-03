import { Router } from 'express';
import { addEmployee } from '../Controller/adminController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = Router();

// Every route in this file requires a valid login AND the 'admin' role
router.use(protect, adminOnly);

router.post('/addemployee', addEmployee);

export default router;