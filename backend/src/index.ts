import "reflect-metadata";
import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import { AppDataSource } from "./config/ormconfig";


const port = 4000;

AppDataSource.initialize()
    .then(() => {
        console.log("DB Connected");
        app.listen(port, () => console.log(`Server running on port ${port}`));
    })
    .catch((err) => console.error(err));
