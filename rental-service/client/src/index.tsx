import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './components/app/app'
import { Setting } from './const'
import { offers } from './mocks/offers'
import { reviews } from './mocks/reviews'
import { offersList } from './mocks/offers-list'
import { Provider } from 'react-redux'
import { store } from './store'
import { ErrorMessage } from  './components/error-message/error-message'
import { checkAuthAction } from './store/api-action'
import { fetchOffersAction } from './store/api-action'
import type { AppDispatch } from './store';


const dispatch = store.dispatch as AppDispatch;


store.dispatch(checkAuthAction());
store.dispatch(fetchOffersAction());


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store = { store }>
      <ErrorMessage/>
    </Provider>
    <Provider store={store}>
      <App rentalOffersCount={Setting.rentOffersCount}
        offersList={offersList}
        offers={offers}
        reviews={reviews}
      />
    </Provider>
  </StrictMode>,
)

