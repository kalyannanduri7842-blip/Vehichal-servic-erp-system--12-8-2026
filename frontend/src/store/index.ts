import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

export type UserRole =
  | 'SUPER_ADMIN'
  | 'SERVICE_CENTER_ADMIN'
  | 'SERVICE_ADVISOR'
  | 'MECHANIC'
  | 'CUSTOMER';

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  branchId?: string;
}

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  refreshToken: string | null;
}

const storedUser = localStorage.getItem('autocare_user');
const initialState: AuthState = {
  user: storedUser ? JSON.parse(storedUser) : null,
  accessToken: localStorage.getItem('autocare_token'),
  refreshToken: localStorage.getItem('autocare_refresh'),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession: (
      state,
      action: PayloadAction<{ user: AuthUser; accessToken: string; refreshToken?: string }>
    ) => {
      state.user = action.payload.user;
      state.accessToken = action.payload.accessToken;
      if (action.payload.refreshToken) {
        state.refreshToken = action.payload.refreshToken;
        localStorage.setItem('autocare_refresh', action.payload.refreshToken);
      }
      localStorage.setItem('autocare_user', JSON.stringify(action.payload.user));
      localStorage.setItem('autocare_token', action.payload.accessToken);
    },
    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      localStorage.removeItem('autocare_user');
      localStorage.removeItem('autocare_token');
      localStorage.removeItem('autocare_refresh');
    },
  },
});

export const { setSession, logout } = authSlice.actions;

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
