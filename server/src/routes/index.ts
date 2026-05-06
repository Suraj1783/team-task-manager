import { Router } from "express";

import healthRoutes from "./health.routes";
import testRoutes from "./test.routes";

const router = Router();

router.use("/health", healthRoutes);

router.use("/test", testRoutes);

export default router;