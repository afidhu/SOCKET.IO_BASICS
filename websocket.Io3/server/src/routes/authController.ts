import { Router } from "express";
import { createuser } from "../controller/authController.ts";



const routers =Router();

routers.post('/', createuser);

export default routers;