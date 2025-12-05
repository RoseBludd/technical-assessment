import {
    Request,
    Response
} from "express";
import { UserService } from "../services/user.service";

const userService = new UserService();

export class UserController {
    static async create(req: Request, res: Response) {
        try {
            const { email, name, password } = req.body;
            const user = await userService.createUser(email, name, password);
            return res.status(201).json(user);
        } catch (e) {
            console.error(e);
            return res.status(400).json({ message: 'Error' });
        }
    }

    static async findAll(req: Request, res: Response) {
        const users = await userService.getUsers();
        return res.json(users);
    }

    static async findOne(req: Request, res: Response) {
        const user = await userService.getUser(+(req.params.id));
        if (!user) return res.status(404).json({ message: "Not found" });
        return res.json(user);
    }

    static async update(req: Request, res: Response) {
        const user = await userService.updateUser(+(req.params.id), req.body);
        return res.json(user);
    }

    static async remove(req: Request, res: Response) {
        await userService.deleteUser(+(req.params.id));
        return res.json({ message: "Deleted" });
    }
}
