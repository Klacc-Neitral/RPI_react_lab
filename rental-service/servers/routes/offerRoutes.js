import { Router } from "express";
import { getAllOffers } from "../controllers/offerController";

const router = new Router();

router.get('/offers',getAllOffers);

export default router;