import { Offer } from '../models/offer.js';
import { User } from '../models/user.js';
import ApiError from '../error/ApiError.js';
import { adaptOfferToClient, adaptFullOfferToClient } from '../adapters/offerAdapter.js';

async function getFullOffer(req, res, next) {
  try {
    const { id } = req.params;

    // Можно добавить базовую проверку id
    if (!id || isNaN(Number(id))) {
      return next(ApiError.badRequest('Invalid offer id'));
    }

    const offer = await Offer.findByPk(id, {
      include: {
        model: User,
        as: 'author'
      }
    });

    if (!offer) {
      return next(ApiError.notFound('Offer not found'));
    }

    const adapted = adaptFullOfferToClient(offer, offer.author);

    return res.send(adapted);

  } catch (error) {
    return next(error);
  }
}

export { getFullOffer };

async function getAllOffers(req, res, next) {
  try {
    const offers = await Offer.findAll();
    const adaptedOOffers = offers.map(adaptOfferToClient);
    res.status(200).json(adaptedOOffers);
  } catch (error) {
    console.error('Не удалось получить список предложений:', error);
  }
}

export async function createOffer(req, res, next) {
 try {
   const {
     title, description, publishDate, city,
     isPremium, isFavorite, rating, type, rooms, guests, price,
     features, commentsCount, latitude, longitude, userId
   } = req.body;


   if (!req.files?.previewImage || req.files.previewImage.length === 0) {
     return next(ApiError.badRequest('Превью изображение обязательно для загрузки'));
   }


   const previewImagePath = `/static/${req.files.previewImage[0].filename}`;


   let processedPhotos = [];
   if (req.files?.photos) {
     processedPhotos = req.files.photos.map(file => `/static/${file.filename}`);
   }


   let parsedFeatures = [];
   if (features) {
     try {
       parsedFeatures = typeof features === 'string' ? JSON.parse(features) : features;
     } catch {
       parsedFeatures = features.split(',');
     }
   }


   const offer = await Offer.create({
     title,
     description,
     publishDate,
     city,
     previewImage: previewImagePath,
     photos: processedPhotos,
     isPremium,
     isFavorite,
     rating,
     type,
     rooms,
     guests,
     price,
     features: parsedFeatures,
     commentsCount,
     latitude,
     longitude,
     authorId: userId
   });


   return res.status(201).json(offer);
 } catch (error) {
   next(ApiError.internal('Не удалось добавить предложение: ' + error.message));
 }
}

const getFavoriteOffers = async (req, res, next) => {
  try {
    const offers = await Offer.findAll({
      where: { isFavorite: true }
    });

    const adaptedOffers = offers.map(adaptOfferToClient);

    return res.json(adaptedOffers);
  } catch (error) {
    console.error(error);
    return next(ApiError.internal('Ошибка при получении избранных предложений'));
  }
};

const toggleFavorite = async (req, res, next) => {
  try {
    const { offerId, status } = req.params;

    const offer = await Offer.findByPk(offerId);
    if (!offer) {
      return next(ApiError.notFound('Предложение не найдено'));
    }

    offer.isFavorite = status === '1';
    await offer.save();

    res.json(adaptOfferToClient(offer));
  } catch (error) {
    next(ApiError.internal('Ошибка при обновлении статуса избранного'));
  }
};



export {getAllOffers, getFavoriteOffers, toggleFavorite};

