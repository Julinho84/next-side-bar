import { combineReducers } from 'redux';

// Reducers
import CartReducer from './cart';
import ModalReducer from './Modal';
import SideNavReducer from './sideNav';

const reducers = combineReducers({
  CartReducer,
  ModalReducer,
  SideNavReducer,
});

export default reducers;
