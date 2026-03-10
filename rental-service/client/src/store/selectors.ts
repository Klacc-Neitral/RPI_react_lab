import { State } from '../types/state';
import { AuthorizationStatusType } from '../types/authorization-status';


export const getAuthorizationStatus = (state: State): AuthorizationStatusType =>
 state.authorizationStatus;

export const getUserData = (state: State) => state.user;

export const getFavoriteOffers = (state: State) => state.favoriteOffers;

export const getIsFavoriteOffersLoading = (state: State) => state.isFavoriteOffersLoading;

export const getCurrentOffer = (state: State) => state.currentOffer;

export const getIsCurrentOfferLoading = (state: State) => state.isCurrentOfferLoading;

export const getIsCurrentOfferNotFound = (state: State) => state.isCurrentOfferNotFound;

export const getCurrentOfferComments = (state: State) => state.currentOfferComments;

export const getIsCurrentOfferCommentsLoading = (state: State) => state.isCurrentOfferCommentsLoading;

export const getIsOfferCommentPosting = (state: State) => state.isOfferCommentPosting;
