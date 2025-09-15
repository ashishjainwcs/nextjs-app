import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: { userName: null, userId: null, userType: null, loggedIn: false },
  reducers: {
    login(state, action) {
      state.userName = action.payload.userName;
      state.userId = action.payload.userId;
      state.userType = action.payload.userType;
      state.loggedIn = action.payload.loggedIn;
    },
    logout(state) {
      state.userName = null;
      state.userId = null;
      state.userType = null;
      state.loggedIn = false;
    },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;