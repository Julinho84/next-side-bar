import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import reducers from "./actions";
import { useDispatch, useSelector, TypedUseSelectorHook } from "react-redux";
import watchFetchData from "./sagas";
import { createWrapper } from 'next-redux-wrapper';
const { logger } = require('redux-logger');

const sagaMiddleware = createSagaMiddleware();


const store = configureStore({
             middleware: (getDefaultMiddleware) => 
            process.env.NODE_ENV === 'development'? getDefaultMiddleware({
              immutableStateInvariant: false,
              thunk: false,
            }).concat(sagaMiddleware).concat(logger): getDefaultMiddleware({
              immutableStateInvariant: false,
              thunk: false,
            }).concat(sagaMiddleware),
            reducer: reducers,
            devTools: process.env.NODE_ENV !== 'production'});



sagaMiddleware.run(watchFetchData);

export default store;

type AppStore = typeof store;
export type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;


export const useAppDispatch: () => AppDispatch = useDispatch;
//export const useAppDispatch = useDispatch.withTypes<AppDispatch>() // Export a hook that can be reused to resolve types
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
const makeStore = () => store;
export const wrapper = createWrapper<AppStore>(makeStore);
