import { Router } from "express";
import { getUsers } from "../controllers/test.controller";
import { asyncHandler } from "../middleware/asyncHandler";

const router = Router();

router.get("/users", asyncHandler(getUsers));

export default router;