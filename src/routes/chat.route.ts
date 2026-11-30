import express from "express";
import {GeminiService} from "../services/gemini.service.ts";
import { ChatController } from "../controllers/chat.controller.ts";
// import { error } from "node:console";

const router = express.Router();

router.post("/", ChatController.generateResponse) ;

export default router;