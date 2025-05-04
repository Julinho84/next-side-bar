import { createSlice, PayloadAction, CaseReducer } from '@reduxjs/toolkit';

interface isModal {
    isVisible:boolean
}
const initStateModal:isModal = { isVisible: false};

//declarar los actions aca 

const isModalshow: CaseReducer<isModal, PayloadAction<boolean>> =
 (state:any, action: PayloadAction<boolean>) => {
   state.isVisible = action.payload;
 }

/**
 * Conexión
 */
const ModalReducer = createSlice({
  name: 'modalSlice',
  initialState: initStateModal,
  reducers: {
    isModalshow
  },
});

export const ModalActions = {
  ...ModalReducer.actions,
};

export default ModalReducer.reducer;
