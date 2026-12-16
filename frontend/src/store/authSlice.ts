import { createSlice } from '@reduxjs/toolkit';
import type { AuthResponse } from '../types/authTypes';

interface AuthState {
    user: AuthResponse | null;
    token: string | null;
    isAuthenticated: boolean;
}

const initialState: AuthState = {
    user: null,
    token: null,
    isAuthenticated: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setCredentials: (state, action) => {
            state.user = action.payload;
            state.token = action.payload.token;
            state.isAuthenticated = true;

            localStorage.setItem('token',action.payload.token);

        },

        logout: (state) => {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;

            localStorage.removeItem('token');
        },
    },

});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
