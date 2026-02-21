import {Router} from 'express';
import upload from '../middleware/upload.js';
import offerRouter from './offerRoutes.js';
import { registration } from '../controllers/userController.js';

const router = new Router();

router.post('/register', upload.single('avatar'), registration);



export default router