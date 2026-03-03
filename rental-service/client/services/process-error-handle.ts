import {store} from '../src/store';
import {setError} from '../src/store/action';
import {clearErrorAction} from '../src/store/api-action';

export const processErrorHandle = (message: string): void => {
 store.dispatch(setError(message));
 store.dispatch(clearErrorAction());
};
