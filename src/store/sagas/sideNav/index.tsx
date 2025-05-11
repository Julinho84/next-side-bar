import { spawn, call, put, takeLatest } from 'redux-saga/effects';
import { createAction, PayloadAction } from '@reduxjs/toolkit';
import { SideNavActions } from '@/store/actions/sideNav';

export function* setIsSideNavSaga(action:PayloadAction<boolean>) {
  yield put(SideNavActions.isSideNavshow(action.payload));
}

export const setIsSideNave = createAction<boolean>('sideNavSlice/setIsSideNavSaga');

export const SideNavActionsSaga = {
  setIsSideNave,
};

function* watchFetchSideNav() {
  yield takeLatest(SideNavActionsSaga.setIsSideNave.type, setIsSideNavSaga);
}

export default function* rootSaga() {
  yield spawn(watchFetchSideNav);
}

