import { createSlice, PayloadAction, CaseReducer } from '@reduxjs/toolkit';

interface isSideNav {
    isVisible:boolean
}
const initStateSideNav:isSideNav = { isVisible: false};

//declarar los actions aca 

const isSideNavshow: CaseReducer<isSideNav, PayloadAction<boolean>> =
 (state:any, action: PayloadAction<boolean>) => {
   state.isVisible = action.payload;
 }

/**
 * Conexión
 */
const SideNavReducer = createSlice({
  name: 'sideNavSlice',
  initialState: initStateSideNav,
  reducers: {
    isSideNavshow
  },
});

export const SideNavActions = {
  ...SideNavReducer.actions,
};

export default SideNavReducer.reducer;
