import React from 'react';
import { Link } from 'react-router-dom';
import { useAppSelector } from '../../hooks';
import { getAuthorizationStatus, getUserData } from '../../store/selectors';
import { AuthorizationStatus } from '../../const';

type HeaderUserNameProps = {
	favoriteCount?: number;
}

function HeaderUserName({ favoriteCount }: HeaderUserNameProps): JSX.Element {
	const authStatus = useAppSelector(getAuthorizationStatus);
	const user = useAppSelector(getUserData);

	if (authStatus !== AuthorizationStatus.Auth || !user) {
		return (
			<li className="header__nav-item user">
				<Link className="header__nav-link header__nav-link--profile" to="/login">
					<div className="header__avatar-wrapper user__avatar-wrapper"></div>
					<span className="header__login">Sign in</span>
				</Link>
			</li>
		);
	}

	return (
		<li className="header__nav-item user">
			<Link className="header__nav-link header__nav-link--profile" to="/favorites">
				<div className="header__avatar-wrapper user__avatar-wrapper"></div>
				<span className="header__user-name user__name">{user.email}</span>
				{typeof favoriteCount === 'number' && (
					<span className="header__favorite-count">{favoriteCount}</span>
				)}
			</Link>
		</li>
	);
}

export { HeaderUserName };

