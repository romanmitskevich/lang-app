import 'dotenv/config';
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import router from "./router/index.js";
import { errorHandlerMiddleware } from './middlewares/error-handler-middleware.js';

const PORT = process.env.PORT || 5000;
const app = express();
const corsOptions = {
    origin: process.env.CLIENT_URL,
    credentials: true,
    optionSuccessStatus: 200
}

app.use(express.json());
app.use(cookieParser());
app.use(cors(corsOptions));
app.use("/api", router);
app.use(errorHandlerMiddleware);
mongoose.set("strictQuery", true); // if true, Mongoose will ensure that only the fields that are specified in your Schema will be saved in the database, and all other fields will not be saved (if some other fields are sent)

const start = async () => {
    try {
        await mongoose.connect(process.env.DB_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        })
        app.listen(PORT, () => console.log(`Сервер запущен на порту ${PORT}`))
    } catch (e) {
        console.log(e)
    }
}

start();
