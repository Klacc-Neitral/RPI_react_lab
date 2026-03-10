import { createReducer } from "@reduxjs/toolkit";
import { CITIES_LOCATION } from "../const";
import { offersList } from "../mocks/offers-list";
import { getCity } from "../utils";
import { FullOffer, OffersList, CityOffer } from '../types/offer';
import { AuthorizationStatus } from '../const';
import { changeCity, offersCityList, requireAuthorization,setError, setOffersDataLoadingStatus } from "./action";
import { checkAuthAction, fetchFavoriteOffersAction, fetchOfferByIdAction, fetchOfferCommentsAction, loginAction, logoutAction, postOfferCommentAction, toggleFavoriteOfferAction } from './api-action';
import { Review } from "../types/review";

const defaultCity = getCity('Paris', CITIES_LOCATION);

export type InitialState = {
  isOffersDataLoading: boolean;
  city: CityOffer | undefined;
  offers: OffersList[];
  favoriteOffers: OffersList[];
  isFavoriteOffersLoading: boolean;
  currentOffer: FullOffer | null;
  isCurrentOfferLoading: boolean;
  isCurrentOfferNotFound: boolean;
  currentOfferComments: Review[];
  isCurrentOfferCommentsLoading: boolean;
  isOfferCommentPosting: boolean;
  authorizationStatus: typeof AuthorizationStatus[keyof typeof AuthorizationStatus];
  error: string | null;
  user: any | null;
};

const initialState: InitialState = {
  city: defaultCity,
  isOffersDataLoading: false,
  offers: [],
  favoriteOffers: [],
  isFavoriteOffersLoading: false,
  currentOffer: null,
  isCurrentOfferLoading: false,
  isCurrentOfferNotFound: false,
  currentOfferComments: [],
  isCurrentOfferCommentsLoading: false,
  isOfferCommentPosting: false,
  authorizationStatus: AuthorizationStatus.Unknown,
  error: null,
  user: null,
};


const reducer = createReducer(initialState, (builder) => {
    builder
        .addCase(changeCity, (state, action) => {
            state.city = action.payload;
        })
        .addCase(offersCityList, (state, action) => {
            state.offers = action.payload;
        })
        .addCase(fetchFavoriteOffersAction.pending, (state) => {
          state.isFavoriteOffersLoading = true;
          state.favoriteOffers = [];
        })
        .addCase(fetchFavoriteOffersAction.fulfilled, (state, action) => {
          state.isFavoriteOffersLoading = false;
          state.favoriteOffers = action.payload;
        })
        .addCase(fetchFavoriteOffersAction.rejected, (state) => {
          state.isFavoriteOffersLoading = false;
          state.favoriteOffers = [];
        })
        .addCase(toggleFavoriteOfferAction.fulfilled, (state, action) => {
          const updatedOffer = action.payload;

          const listOffer = state.offers.find((o) => o.id === updatedOffer.id);
          if (listOffer) {
            listOffer.isFavorite = updatedOffer.isFavorite;
          }

          if (state.currentOffer?.id === updatedOffer.id) {
            state.currentOffer.isFavorite = updatedOffer.isFavorite;
          }

          const favoriteIndex = state.favoriteOffers.findIndex((o) => o.id === updatedOffer.id);
          if (updatedOffer.isFavorite) {
            if (favoriteIndex === -1) {
              state.favoriteOffers.unshift(updatedOffer);
            } else {
              state.favoriteOffers[favoriteIndex] = updatedOffer;
            }
          } else if (favoriteIndex !== -1) {
            state.favoriteOffers.splice(favoriteIndex, 1);
          }
        })
        .addCase(requireAuthorization, (state, action) => {
            state.authorizationStatus = action.payload;
        })
        .addCase(fetchOfferByIdAction.pending, (state) => {
          state.isCurrentOfferLoading = true;
          state.currentOffer = null;
          state.isCurrentOfferNotFound = false;
        })
        .addCase(fetchOfferByIdAction.fulfilled, (state, action) => {
          state.isCurrentOfferLoading = false;
          state.currentOffer = action.payload;
          state.isCurrentOfferNotFound = false;
        })
        .addCase(fetchOfferByIdAction.rejected, (state, action) => {
          state.isCurrentOfferLoading = false;
          state.currentOffer = null;
          state.isCurrentOfferNotFound = action.payload === 'NOT_FOUND';
        })
        .addCase(fetchOfferCommentsAction.pending, (state) => {
          state.isCurrentOfferCommentsLoading = true;
          state.currentOfferComments = [];
        })
        .addCase(fetchOfferCommentsAction.fulfilled, (state, action) => {
          state.isCurrentOfferCommentsLoading = false;
          state.currentOfferComments = action.payload;
        })
        .addCase(fetchOfferCommentsAction.rejected, (state) => {
          state.isCurrentOfferCommentsLoading = false;
          state.currentOfferComments = [];
        })
        .addCase(postOfferCommentAction.pending, (state) => {
          state.isOfferCommentPosting = true;
        })
        .addCase(postOfferCommentAction.fulfilled, (state, action) => {
          state.isOfferCommentPosting = false;
          state.currentOfferComments = [action.payload, ...state.currentOfferComments];
        })
        .addCase(postOfferCommentAction.rejected, (state) => {
          state.isOfferCommentPosting = false;
        })
        .addCase(checkAuthAction.fulfilled, (state, action) => {
          state.authorizationStatus = AuthorizationStatus.Auth;
          state.user = action.payload;
        })
        .addCase(checkAuthAction.rejected, (state) => {
          state.authorizationStatus = AuthorizationStatus.NoAuth;
          state.user = null;
        })
        .addCase(loginAction.fulfilled, (state, action) => {
          state.user = action.payload;
        })
        .addCase(logoutAction.fulfilled, (state) => {
          state.user = null;
          state.favoriteOffers = [];
        })
        .addCase(setError, (state, action) => {
            state.error = action.payload;
        })
        .addCase(setOffersDataLoadingStatus, (state, action) => {
           state.isOffersDataLoading = action.payload;
         })



}
);

export {reducer};
