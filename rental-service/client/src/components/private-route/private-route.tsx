
import { Navigate, Outlet } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';

type AuthorizationStatusType =
  typeof AuthorizationStatus[keyof typeof AuthorizationStatus];
type PrivateRouteProps = {
  authorizationStatus: AuthorizationStatusType;
};

export function PrivateRoute({ authorizationStatus }: PrivateRouteProps) {
  if (authorizationStatus === AuthorizationStatus.Unknown) {

    return null; 
  }

  if (authorizationStatus !== AuthorizationStatus.Auth) {
    return <Navigate to={AppRoute.Login} replace />;
  }


  return <Outlet />;
}
