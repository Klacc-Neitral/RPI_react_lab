import { useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FavoritesCardList } from "../../components/favorites-card-list/favorite-card-list";
import { HeaderUserName } from "../../components/header_user-name/header_user-name";
import { Logo } from "../../components/logo/logo";
import LoadingPage from "../../components/spinner/spinner";
import { AppRoute, AuthorizationStatus } from "../../const";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { fetchFavoriteOffersAction, logoutAction } from "../../store/api-action";
import {
  getAuthorizationStatus,
  getFavoriteOffers,
  getIsFavoriteOffersLoading,
  getUserData,
} from "../../store/selectors";
import { OffersList } from "../../types/offer";

function FavoritesPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const authStatus = useAppSelector(getAuthorizationStatus);
  const user = useAppSelector(getUserData);

  const favoriteOffers = useAppSelector(getFavoriteOffers);
  const isFavoriteOffersLoading = useAppSelector(getIsFavoriteOffersLoading);

  useEffect(() => {
    dispatch(fetchFavoriteOffersAction());
  }, [dispatch]);

  const groupedByCity = useMemo(() => {
    const map = new Map<string, OffersList[]>();

    favoriteOffers.forEach((offer) => {
      const cityName = offer.city.name;
      const existing = map.get(cityName) ?? [];
      existing.push(offer);
      map.set(cityName, existing);
    });

    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, [favoriteOffers]);

  const handleSignOutClick = () => {
    dispatch(logoutAction());
    navigate(AppRoute.Main);
  };

  if (isFavoriteOffersLoading) {
    return <LoadingPage />;
  }

  const favoritesCount = favoriteOffers.length;
  const isEmpty = favoritesCount === 0;

  return (
    <div className={`page${isEmpty ? " page--favorites-empty" : ""}`}>
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Logo />
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                <HeaderUserName favoriteCount={favoritesCount} />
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

      <main
        className={`page__main page__main--favorites${isEmpty ? " page__main--favorites-empty" : ""}`}
      >
        <div className="page__favorites-container container">
          {isEmpty ? (
            <section className="favorites favorites--empty">
              <h1 className="visually-hidden">Favorites (empty)</h1>
              <div className="favorites__status-wrapper">
                <b className="favorites__status">Nothing yet saved.</b>
                <p className="favorites__status-description">
                  Save properties to narrow down search or plan your future trips.
                </p>
              </div>
            </section>
          ) : (
            <section className="favorites">
              <h1 className="favorites__title">Saved listing</h1>
              <ul className="favorites__list">
                {groupedByCity.map(([cityName, cityOffers]) => (
                  <li className="favorites__locations-items" key={cityName}>
                    <div className="favorites__locations locations locations--current">
                      <div className="locations__item">
                        <Link className="locations__item-link" to={AppRoute.Main}>
                          <span>{cityName}</span>
                        </Link>
                      </div>
                    </div>
                    <FavoritesCardList offersList={cityOffers} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>

      <footer className={`footer${isEmpty ? "" : " container"}`}>
        <Link className="footer__logo-link" to={AppRoute.Main}>
          <img
            className="footer__logo"
            src="/img/logo.svg"
            alt="Rent service logo"
            width="64"
            height="33"
          />
        </Link>
      </footer>
    </div>
  );
}

export { FavoritesPage };
