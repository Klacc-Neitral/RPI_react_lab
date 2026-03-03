// components/private-route/private-route.tsx
import { Navigate, Outlet } from 'react-router-dom';
import { AuthorizationStatus } from '../../const';
import LoadingPage from '../spinner/spinner'; // или твой Loading

type PrivateRouteProps = {
  authorizationStatus: AuthorizationStatus;
};

export const PrivateRoute = ({ authorizationStatus }: PrivateRouteProps) => {
  if (authorizationStatus === AuthorizationStatus.Unknown) {
    return <LoadingPage />;
  }

  if (authorizationStatus !== AuthorizationStatus.Auth) {
    return <Navigate to={AppRoute.Login} replace />;
  }

  // Если авторизован → рендерим дочерние маршруты
  return <Outlet />;
};