import express, { type NextFunction, type Request, type Response } from 'express';
import db from './db';
import UserRepo from "./repo"
const app = express();
const PORT = 3000;
app.use(express.json());
app.get('/', (req: Request, res: Response, next: NextFunction) => {
    res.send('Hello, World!')
});
app.post('/api/create-user', async (req: Request, res: Response, next: NextFunction) => {
    const { username, email } = req.body;
    let data = await UserRepo.createUser(username, email)
    res.status(201).json(data);
})

app.get('/api/users', async (req: Request, res: Response, next: NextFunction) => {
    let data = await UserRepo.getAllUsers()
    res.status(200).json(data)
})
app.put('/api/update-user/:id', async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    console.log("body", req.body);
    const { username, email } = req.body;
    let data = await UserRepo.updateUser(Number(id), username, email)
    res.status(200).json(data)
})
app.get('/api/user/:id', async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    let data = await UserRepo.getUserById(Number(id))
    res.status(200).json(data)
});
app.delete('/api/delete-user/:id', (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    let data = UserRepo.deleteUser(Number(id))
    res.status(200).json(data);
})

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
})
