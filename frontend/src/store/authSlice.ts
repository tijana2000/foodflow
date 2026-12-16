import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthResponse, User } from '../types/authTypes';
import { clearSession, loadSession, saveSession } from './authStorage';

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
}

const session = loadSession();

const initialState: AuthState = {
    user: session?.user ?? null,
    token: session?.token ?? null,
    isAuthenticated: session !== null,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (state, action: PayloadAction<AuthResponse>) => {
            state.user = action.payload.user;
            state.token = action.payload.token;
            state.isAuthenticated = true;

            saveSession(action.payload);
        },

        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;

            clearSession();
        },
    },

});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
