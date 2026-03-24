import { Logo } from "../logo/logo";
import { HeaderUserName } from "../header_user-name/header_user-name";
import { useAppDispatch, useAppSelector } from "../../hooks";
import { AuthorizationStatus } from "../../const";
import { logoutAction } from "../../store/api-action";
import { getFavoritesLength } from "../../utils";
import { getAuthorizationStatus, getUserData } from "../../store/selectors";

function Header(): JSX.Element {
  const dispatch = useAppDispatch();

  const authStatus = useAppSelector(getAuthorizationStatus);
  const user = useAppSelector(getUserData);
  const offers = useAppSelector((state) => state.offers);

  const favoriteCount = getFavoritesLength(offers);

  const handleSignOutClick = () => {
    dispatch(logoutAction());
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header__wrapper">
          <div className="header__left">
            <Logo />
          </div>
          <nav className="header__nav">
            <ul className="header__nav-list">
              <HeaderUserName favoriteCount={favoriteCount} />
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
  );
}

export { Header };

