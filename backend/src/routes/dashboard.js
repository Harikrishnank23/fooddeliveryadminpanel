import express from 'express';
const router = express.Router();

import ctrl from '../controllers/dashboardController.js';

router.get('/', ctrl.summary);

export default router;

