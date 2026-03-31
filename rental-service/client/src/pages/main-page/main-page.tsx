import { useState } from "react";
import { Logo } from "../../components/logo/logo";
import { HeaderUserName } from "../../components/header_user-name/header_user-name";
import { CitiesCardList } from "../../components/citiescardlist/citiescard-list";
import Map from "../../components/map/map";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { getFavoritesLength, getOffersByCity, sortOffersByType } from "../../utils";
import { CitiesList } from "../../components/cities-list/cities-list";
import { SortOffer } from "../../types/sort";
import { SortOptions } from "../../components/sort-options/sort-options";
import { AuthorizationStatus } from "../../const";
import { getAuthorizationStatus, getUserData } from "../../store/selectors";
import { logoutAction } from "../../store/api-action";

function MainPage() {
    const [selectedOfferId, setSelectedOfferId] = useState<string | undefined>(undefined);
    const [activeSort, setActiveSort] = useState<SortOffer>('Popular');

    const dispatch = useAppDispatch();
    const authStatus = useAppSelector(getAuthorizationStatus);
    const user = useAppSelector(getUserData);

    const selectedCity = useAppSelector((state) => state.city);
    const offersList = useAppSelector((state) => state.offers);

    const selectedCityOffers = (selectedCity
        ? getOffersByCity(selectedCity.name, offersList)
        : []) || [];

    const rentalOffersCount = selectedCityOffers?.length;
    const isEmptyOffers = rentalOffersCount === 0;

    const defaultCityLocation = { lat: 52.3702, lng: 4.8952, zoom: 19 };

    const activeCityLat =
        selectedCityOffers[0]?.location.latitude ??
        selectedCity?.location.latitude ??
        defaultCityLocation.lat;

    const activeCityLng =
        selectedCityOffers[0]?.location.longitude ??
        selectedCity?.location.longitude ??
        defaultCityLocation.lng;

    const city = selectedCity
        ? {
            lat: activeCityLat,
            lng: activeCityLng,
            zoom: 13,
        }
        : defaultCityLocation;

    const points = selectedCityOffers.map((o) => ({
        id: o.id,
        title: o.title,
        lat: o.location.latitude,
        lng: o.location.longitude,
    }));

    const handleListItemHover = (offerId: string | undefined) => {
        setSelectedOfferId(offerId);
    };

    const handleSignOutClick = () => {
        dispatch(logoutAction());
    };

    const favoriteLength = getFavoritesLength(offersList);
    return (
        <div className="page page--gray page--main">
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

            <main className={`page__main page__main--index${isEmptyOffers ? ' page__main--index-empty' : ''}`}>
                <h1 className="visually-hidden">Cities</h1>
                <div className="tabs">
                    <section className="locations container">
                        <CitiesList selectedCity={selectedCity} />
                    </section>
                </div>
                <div className="cities">
                    {isEmptyOffers ? (
                        <div className="cities__places-container cities__places-container--empty container">
                            <section className="cities__no-places">
                                <div className="cities__status-wrapper tabs__content">
                                    <b className="cities__status">No places to stay available</b>
                                    <p className="cities__status-description">We could not find any property available at the moment in {selectedCity?.name}</p>
                                </div>
                            </section>
                            <div className="cities__right-section"></div>
                        </div>
                    ) : (
                        <div className="cities__places-container container">
                            <section className="cities__places places">
                                <h2 className="visually-hidden">Places</h2>
                                <SortOptions activeSorting={activeSort} onChange={(newSorting) => setActiveSort(newSorting)} />
                                <b className="places__found">{rentalOffersCount} places to stay in {selectedCity?.name}</b>
                                <CitiesCardList
                                    offersList={sortOffersByType(selectedCityOffers, activeSort)}
                                    onListItemHover={handleListItemHover}
                                />
                            </section>
                            <div className="cities__right-section">
                                <section className="cities__map map">
                                    <Map city={city} points={points} selectedPointId={selectedOfferId} />
                                </section>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export { MainPage };
