import { Review } from '../models/review.js'
import ApiError from '../error/ApiError.js';
import { adaptReviewToClient } from '../adapters/reviewAdapter.js';
import { User } from '../models/user.js';


const addReview = async (req, res, next) => {
  try {
    const { comment, rating } = req.body;
    const offerId = req.params.offerId;
    const userId = req.user.id;

    if (!comment || !rating || !offerId) {
      return next(ApiError.badRequest('Не хватает данных для комментария'));
    }

    const review = await Review.create({
      text: comment,
      rating,
      authorId: userId,
      OfferId: offerId
    });

    const created = await Review.findByPk(review.id, {
      include: { model: User, as: 'author' },
    });

    if (!created) {
      return next(ApiError.internal('Review not found after create'));
    }

    res.status(201).json(adaptReviewToClient(created));
  } catch (error) {
    console.error(error);
    next(ApiError.badRequest('Ошибка при добавлении комментария'));
  }
};

const getReviewsByOfferId = async (req, res, next) => {
  try {
    const reviews = await Review.findAll({
      where: { OfferId: req.params.offerId },
      include: { model: User, as: 'author' },
      order: [['publishDate', 'DESC']]
    });

    const adaptedReviews = reviews.map(adaptReviewToClient);
    res.json(adaptedReviews);
  } catch (error) {
    console.error(error);
    next(ApiError.internal('Ошибка при получении комментариев'));
  }
};

const logout = (req, res) => {
    res.status(204).send();
};



export { getReviewsByOfferId, addReview, logout }

