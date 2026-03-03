import { createReducer } from "@reduxjs/toolkit";
import { CITIES_LOCATION } from "../const";
import { offersList } from "../mocks/offers-list";
import { getCity } from "../utils";
import { OffersList, CityOffer } from '../types/offer';
import { AuthorizationStatus } from '../const';
import { changeCity, offersCityList, requireAuthorization,setError, setOffersDataLoadingStatus } from "./action";

const defaultCity = getCity('Paris', CITIES_LOCATION);

export type InitialState = {
  isOffersDataLoading: boolean;
  city: CityOffer | undefined;
  offers: OffersList[];
  authorizationStatus: typeof AuthorizationStatus[keyof typeof AuthorizationStatus];
  error: string | null;
};

const initialState: InitialState = {
  city: defaultCity,
  isOffersDataLoading: false,
  offers: [],
  authorizationStatus: AuthorizationStatus,
  error: null,
};


const reducer = createReducer(initialState, (builder) => {
    builder
        .addCase(changeCity, (state, action) => {
            state.city = action.payload;
        })
        .addCase(offersCityList, (state, action) => {
            state.offers = action.payload;
        })
        .addCase(requireAuthorization, (state, action) => {
            state.authorizationStatus = action.payload;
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