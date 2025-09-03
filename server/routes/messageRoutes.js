import express from "express";
import { protectRoute } from "../middleware/auth.js";
import { getMessages, getUserForSidebar, markMessageAsSeen, sendMesssage } from "../controllers/messageController.js";

const messageRouter =express.Router();

messageRouter.get("/users",protectRoute,getUserForSidebar);
messageRouter.get("/:id",protectRoute,getMessages);
messageRouter.put("/mark/:id",protectRoute, markMessageAsSeen);
messageRouter.post("/send/:id",protectRoute,sendMesssage);

export default messageRouter;

