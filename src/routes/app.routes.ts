import express, { Express, Request, Response, Router } from 'express';
import userRouter from './user.routes';
import authRouter from './auth.routes';
import profileRouter from './profile.routes';

const router: Router = express.Router();

router.get('/', (req: Request, res: Response) => {
    return res.send('Welcome to Pengadaan Backend API');
});
router.get('/hai', (req: Request, res: Response) => {
    return res.send('Hai');
});

router.get('/ping', (req: Request, res: Response) => {
    return res.send(`pong`);
});

router.use('/profile', profileRouter);
router.use('/users', userRouter);
router.use('/auth', authRouter);


export default router;