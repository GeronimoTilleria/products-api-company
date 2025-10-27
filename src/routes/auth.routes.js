import { Router } from 'express';
import * as authCtrl from '@/controllers/auth.controller.js';
const router = Router();

// For to can to register
router.post('/signup', authCtrl.signup);

// For to can to enter
router.post('/signin', authCtrl.signin);

export default router;
