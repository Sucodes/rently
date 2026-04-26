import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../types/types';

interface LoginPayload {
  user: User;
  access_token: string;
}

interface AuthState {
  user: User | null;
  access_token: string | null;
}

const storedUser = localStorage.getItem('user');
const storedToken = localStorage.getItem('access_token');

const initialState: AuthState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  access_token: storedToken || null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<LoginPayload>) => {
      state.user = action.payload.user;
      state.access_token = action.payload.access_token;

      localStorage.setItem('access_token', action.payload.access_token);
      localStorage.setItem('user', JSON.stringify(action.payload.user));
    },

    logout: (state) => {
      state.user = null;
      state.access_token = null;

      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
    }
  }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
