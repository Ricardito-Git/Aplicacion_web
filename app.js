import mongoose from "mongoose";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { test } from "./backend/controllers/alumnos.controllers.js";


dotenv.config();
mongoose.connect(process.env.url_bd)

.then(() => console.log("Funciono la base de datos ")
)
.catch((error) => console.log("no funciona la papa"))

const app = express();
app.use (cors());

app.listen(4000, () => console.log("Funciona el servidor "))

test();