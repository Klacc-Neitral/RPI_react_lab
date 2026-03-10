import { JSX } from "react";
import { MainPage } from "../../pages/main-page/main-page";
import { FavoritesPage } from "../../pages/favorites-page/favorites-page";
import { LoginPage } from "../../pages/login-page/login-page";
import { OfferPage } from "../../pages/offer-page/offer-page";
import { NotFoundPage } from "../../pages/not-found-page/not-found-page";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppRoute, AuthorizationStatus } from "../../const";
import { PrivateRoute } from "../private-route/private-route";
import { FullOffer, OffersList } from "../../types/offer";
import { Review } from "../../types/review";
import { useAppSelector } from "../../hooks/index"
import LoadingPage from '../spinner/spinner'


type AppMainPageProps = {
    
    rentalOffersCount: number;
    offers: FullOffer[];
    offersList: OffersList[];
    reviews: Review[];
}

function App({ rentalOffersCount, offers, offersList, reviews }: AppMainPageProps): JSX.Element {
    const authorizationStatus = useAppSelector((state) => state.authorizationStatus);
    const isQuestionsDataLoading = useAppSelector((state) => state.isOffersDataLoading);

    if (authorizationStatus === AuthorizationStatus.Unknown || isQuestionsDataLoading) {
    return (
        <LoadingPage />
    );
    }
    return (
        <BrowserRouter>
            <Routes>
                <Route path={AppRoute.Main} element={<MainPage />} />

                <Route
                    path={`${AppRoute.Offer}/:id`}
                    element={<OfferPage />}
                />
                <Route
                    path={AppRoute.Login}
                    element={<LoginPage />}
                    />

                <Route path={AppRoute.NotFound} element={<NotFoundPage />} />

                <Route
                    element={<PrivateRoute authorizationStatus={authorizationStatus} />}
                >
                    <Route
                    path={AppRoute.Favorites}
                    element={<FavoritesPage />}
                    />
                </Route>

                <Route path="*" element={<Navigate to={AppRoute.NotFound} replace />} />
                </Routes>
        </BrowserRouter>
    )
}

export default App;
