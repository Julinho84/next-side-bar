import { spawn, call, put, takeLatest } from 'redux-saga/effects';
import { createAction, PayloadAction } from '@reduxjs/toolkit';
import { ModalActions } from '@/store/actions/Modal';

export function* setIsModalSaga(action:PayloadAction<boolean>) {
  yield put(ModalActions.isModalshow(action.payload));
}

export const setIsModal = createAction<boolean>('modalSlice/setIsModalSaga');

export const ModalActionsSaga = {
  setIsModal,
};

function* watchFetchModal() {
  yield takeLatest(ModalActionsSaga.setIsModal.type, setIsModalSaga);
}

export default function* rootSaga() {
  yield spawn(watchFetchModal);
}

