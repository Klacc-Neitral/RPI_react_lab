import {AxiosInstance} from 'axios';
import axios from 'axios';
import {createAsyncThunk} from '@reduxjs/toolkit';
import { FullOffer, OffersList } from '../types/offer.js';
import {offersCityList, requireAuthorization} from './action';
import { setOffersDataLoadingStatus } from './action';
import {saveToken, dropToken} from '../../services/token.js';
import { setError } from './action';
import { TIMEOUT_SHOW_ERROR } from '../const';
import {APIRoute, AuthorizationStatus} from '../const';
import {AuthData, UserData} from '../types/user-data';
import { Review } from '../types/review';


const fetchOffersAction = createAsyncThunk<void, undefined, {
  extra: AxiosInstance;
}>(
  'data/fetchOffers',
  async (_arg, { dispatch, extra: api }) => {
    dispatch(setOffersDataLoadingStatus(true));

    const { data } = await api.get<OffersList[]>(APIRoute.Offers);

    dispatch(setOffersDataLoadingStatus(false));
    dispatch(offersCityList(data));
  }
);

const fetchFavoriteOffersAction = createAsyncThunk<OffersList[], undefined, {
  extra: AxiosInstance;
}>(
  'data/fetchFavoriteOffers',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<OffersList[]>(APIRoute.FavoriteOffers);
    return data;
  }
);

const toggleFavoriteOfferAction = createAsyncThunk<
  OffersList,
  { offerId: string; status: 0 | 1 },
  { extra: AxiosInstance }
>(
  'data/toggleFavoriteOffer',
  async ({ offerId, status }, { extra: api }) => {
    const { data } = await api.post<OffersList>(`${APIRoute.Favorite}/${offerId}/${status}`);
    return data;
  }
);

const fetchOfferByIdAction = createAsyncThunk<FullOffer, string, {
  extra: AxiosInstance;
  rejectValue: 'NOT_FOUND' | 'ERROR';
}>(
  'data/fetchOfferById',
  async (offerId, { extra: api, rejectWithValue }) => {
    try {
      const { data } = await api.get<FullOffer>(`${APIRoute.Offers}/${offerId}`);
      return data;
    } catch (err) {
      if (axios.isAxiosError(err) && err.response) {
        const status = err.response.status;
        if (status === 400 || status === 404) {
          return rejectWithValue('NOT_FOUND');
        }
      }
      return rejectWithValue('ERROR');
    }
  }
);

const fetchOfferCommentsAction = createAsyncThunk<Review[], string, {
  extra: AxiosInstance;
}>(
  'data/fetchOfferComments',
  async (offerId, { extra: api }) => {
    const { data } = await api.get<Omit<Review, 'offerId'>[]>(`${APIRoute.Comments}/${offerId}`);
    return data.map((review) => ({ ...review, offerId }));
  }
);

const postOfferCommentAction = createAsyncThunk<
  Review,
  { offerId: string; comment: string; rating: number },
  { extra: AxiosInstance }
>(
  'data/postOfferComment',
  async ({ offerId, comment, rating }, { extra: api }) => {
    const { data } = await api.post<Omit<Review, 'offerId'>>(
      `${APIRoute.Comments}/${offerId}`,
      { comment, rating }
    );
    return { ...data, offerId };
  }
);

const checkAuthAction = createAsyncThunk<UserData, undefined, {
  extra: AxiosInstance;
}>(
  'user/checkAuth',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<UserData>(APIRoute.Login);
    return data;
  },
);

const logoutAction = createAsyncThunk<void, undefined, {
 extra: AxiosInstance;
}>(
 'user/logout',
 async (_arg, {dispatch, extra: api}) => {
   await api.delete(APIRoute.Logout);
   dropToken();
   dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
 },
);

const clearErrorAction = createAsyncThunk(
  'clearError',
  async (_arg, { dispatch }) => {
    setTimeout(() => {
      dispatch(setError(null));
    }, TIMEOUT_SHOW_ERROR);
  }
);

 const loginAction = createAsyncThunk<
 UserData,       
 AuthData,       
 { extra: AxiosInstance }
>(
 'user/login',
 async ({ email, password }, { dispatch, extra: api, rejectWithValue }) => {
   try {
     const { data: loginData } = await api.post<{ token: string }>(APIRoute.Login, { email, password });
     saveToken(loginData.token);

     const { data: userData } = await api.get<UserData>(APIRoute.Login);
     dispatch(requireAuthorization(AuthorizationStatus.Auth));
     return userData;
   } catch (err) {
     dropToken();
     dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
     return rejectWithValue('Login failed');
   }
 }
);

export {
  fetchOffersAction,
  fetchFavoriteOffersAction,
  toggleFavoriteOfferAction,
  fetchOfferByIdAction,
  fetchOfferCommentsAction,
  postOfferCommentAction,
  checkAuthAction,
  loginAction,
  logoutAction,
  clearErrorAction
}
