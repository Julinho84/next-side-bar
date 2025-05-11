import { fork,all } from 'redux-saga/effects';
import CartSaga from '@/store/sagas/cart';
import SideNavSaga from '@/store/sagas/sideNav';
import ModalSaga from '@/store/sagas/modal';

export default function* rootSaga() {
  yield all([
    fork(CartSaga),
    fork(ModalSaga),
    fork(SideNavSaga),
  ]);
}
