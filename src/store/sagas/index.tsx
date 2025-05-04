import { fork,all } from 'redux-saga/effects';
import CartSaga from './cart';
import SideNavSaga from './sideNav';
import ModalSaga from './modal';

export default function* rootSaga() {
  yield all([
    fork(CartSaga),
    fork(ModalSaga),
    fork(SideNavSaga),
  ]);
}
