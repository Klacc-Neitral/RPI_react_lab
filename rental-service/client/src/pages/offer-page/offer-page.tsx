import React, { useEffect } from "react";
import { Logo } from "../../components/logo/logo";
import { HeaderUserName } from "../../components/header_user-name/header_user-name";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { getFavoritesLength } from "../../utils";
import { useParams } from "react-router-dom";
import { NotFoundPage } from "../not-found-page/not-found-page";
import { ReviewsForm } from "../../components/reviews-form/reviews-form";
import { ReviewsList } from "../../components/reviews-list/reviews-list";
import Map from "../../components/map/map";
import { NearPlacesCardList } from "../../components/near-places-card-list/near-places-card-list";
import LoadingPage from "../../components/spinner/spinner";
import { AppRoute, AuthorizationStatus } from "../../const";
import { Navigate, useNavigate } from "react-router-dom";
import {
    getAuthorizationStatus,
    getCurrentOffer,
    getCurrentOfferComments,
    getIsCurrentOfferCommentsLoading,
    getIsCurrentOfferLoading,
    getIsCurrentOfferNotFound,
    getUserData
} from "../../store/selectors";
import { fetchOfferByIdAction, fetchOfferCommentsAction, logoutAction, toggleFavoriteOfferAction } from "../../store/api-action";

function OfferPage() {
    const { id } = useParams();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const offer = useAppSelector(getCurrentOffer);
    const isOfferLoading = useAppSelector(getIsCurrentOfferLoading);
    const offerComments = useAppSelector(getCurrentOfferComments);
    const isOfferCommentsLoading = useAppSelector(getIsCurrentOfferCommentsLoading);
    const isOfferNotFound = useAppSelector(getIsCurrentOfferNotFound);


    const authStatus = useAppSelector(getAuthorizationStatus);
    const user = useAppSelector(getUserData);

    const offersList = useAppSelector((state) => state.offers);
    const favoriteLength = getFavoritesLength(offersList);

    useEffect(() => {
        if (!id) {
            return;
        }

        dispatch(fetchOfferByIdAction(id));
        dispatch(fetchOfferCommentsAction(id));
    }, [dispatch, id]);

    if (!id) {
        return <Navigate to={AppRoute.NotFound} replace />;
    }

    if (isOfferLoading || (isOfferCommentsLoading && !offer)) {
        return <LoadingPage />;
    }

    if (isOfferNotFound) {
        return <Navigate to={AppRoute.NotFound} replace />;
    }

    if (!offer) {
        return <NotFoundPage />;
    }

    const ratingPercent = Math.round(offer.rating * 20);
    const offerReviews = offerComments;

    const handleSignOutClick = () => {
        dispatch(logoutAction());
    };

    const handleOfferBookmarkClick = () => {
        if (authStatus !== AuthorizationStatus.Auth) {
            navigate(AppRoute.Login);
            return;
        }

        dispatch(toggleFavoriteOfferAction({ offerId: offer.id, status: offer.isFavorite ? 0 : 1 }));
    };

    const cityLocation = offer.city.location;
    const city = {
        lat: cityLocation.latitude,
        lng: cityLocation.longitude,
        zoom: cityLocation.zoom + 1,
    };

    const nearbyOffers = offersList
        .filter((item) => item.id !== offer.id && item.city.name === offer.city.name)
        .slice(0, 3);

    const nearbyPoints = nearbyOffers.map((item) => ({
        id: item.id,
        title: item.title,
        lat: item.location.latitude,
        lng: item.location.longitude,
    }));

    
    return (
        <div className="page">
            <header className="header">
                <div className="container">
                    <div className="header__wrapper">
                        <div className="header__left">
                            <Logo />
                        </div>
                        <nav className="header__nav">
                            <ul className="header__nav-list">
                                <HeaderUserName favoriteCount={favoriteLength} />
                                {authStatus === AuthorizationStatus.Auth && user && (
                                    <li className="header__nav-item">
                                        <button
                                            className="header__nav-link"
                                            type="button"
                                            onClick={handleSignOutClick}
                                        >
                                            <span className="header__signout">Sign out</span>
                                        </button>
                                    </li>
                                )}
                            </ul>
                        </nav>
                    </div>
                </div>
            </header>

            <main className="page__main page__main--offer">
                <section className="offer">
                    <div className="offer__gallery-container container">
                        <div className="offer__gallery">
                            {offer.images.map((src, i) => (
                                <div className="offer__image-wrapper" key={i}>
                                    <img className="offer__image" src={src} alt="Photo studio" />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="offer__container container">
                        <div className="offer__wrapper">
                            {offer.isPremium && (
                                <div className="offer__mark">
                                    <span>Premium</span>
                                </div>
                            )}
                            <div className="offer__name-wrapper">
                                <h1 className="offer__name">{offer.title}</h1>
                                <button
                                    className={`offer__bookmark-button button${offer.isFavorite ? " offer__bookmark-button--active" : ""}`}
                                    type="button"
                                    onClick={handleOfferBookmarkClick}
                                >
                                    <svg className="offer__bookmark-icon" width="31" height="33">
                                        <use xlinkHref="#icon-bookmark"></use>
                                    </svg>
                                    <span className="visually-hidden">{offer.isFavorite ? "In bookmarks" : "To bookmarks"}</span>
                                </button>
                            </div>
                            <div className="offer__rating rating">
                                <div className="offer__stars rating__stars">
                                    <span style={{ width: `${ratingPercent}%` }}></span>
                                    <span className="visually-hidden">Rating</span>
                                </div>
                                <span className="offer__rating-value rating__value">{offer.rating}</span>                            </div>

                            <ul className="offer__features">
                                <li className="offer__feature offer__feature--entire">{offer.type}</li>
                                <li className="offer__feature offer__feature--bedrooms">{offer.bedrooms} Bedrooms</li>
                                <li className="offer__feature offer__feature--adults">Max {offer.maxAdults} adults</li>
                            </ul>

                            <div className="offer__price">
                                <b className="offer__price-value">€{offer.price}</b>
                                <span className="offer__price-text">&nbsp;night</span>
                            </div>

                            <div className="offer__inside">
                                <h2 className="offer__inside-title">What&apos;s inside</h2>
                                <ul className="offer__inside-list">
                                    {offer.goods.map((item) => (
                                        <li className="offer__inside-item" key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="offer__host">
                                <h2 className="offer__host-title">Meet the host</h2>
                                <div className="offer__host-user user">
                                    <div className={`offer__avatar-wrapper user__avatar-wrapper ${offer.host.isPro ? "offer__avatar-wrapper--pro" : ""}`}>
                                        <img
                                            className="offer__avatar user__avatar"
                                            src={offer.host.avatarUrl}
                                            width="74"
                                            height="74"
                                            alt="Host avatar"
                                        />
                                    </div>
                                    <span className="offer__user-name">{offer.host.name}</span>
                                    {offer.host.isPro && <span className="offer__user-status">Pro</span>}
                                </div>
                                <div className="offer__description">
                                    <p className="offer__text">{offer.description}</p>
                                </div>
                            </div>

                            <section className="offer__reviews reviews">
                                <ReviewsList reviews={offerReviews} />
                                {authStatus === AuthorizationStatus.Auth && user && (
                                    <ReviewsForm offerId={offer.id} />
                                )}
                            </section>
                        </div>
                    </div>

                    <section className="offer__map map">
                        <Map city={city} points={nearbyPoints} className="offer__map" style={{ width: "80%", margin: "0 auto" }} />
                    </section>
                </section>

                <div className="container">
                    <section className="near-places places">
                        <h2 className="near-places__title">Other places in the neighbourhood</h2>
                        <NearPlacesCardList offersList={nearbyOffers} />
                    </section>
                </div>
            </main>
        </div>
    );
}

export { OfferPage };
