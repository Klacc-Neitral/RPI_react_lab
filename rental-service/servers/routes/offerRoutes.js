import { Router } from "express";
import offerRouter from "./offerRoutes.js";
import upload from "../middleware/upload.js";
import { createOffer, getAllOffers, getFullOffer, getFavoriteOffers, toggleFavorite  } from "../controllers/offerController.js";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = new Router();

router.get('/offers',getAllOffers);
router.get('/offers/favorite', getFavoriteOffers);
router.get('/offers/:id', getFullOffer);
router.post('/favorite/:offerId/:status', authenticateToken, toggleFavorite);
router.post('/offers', upload.fields([  
    {name:'previewImage', maxCount: 1},
    {name: 'photos', maxCount: 6 }
    ]), createOffer
);

export default router;