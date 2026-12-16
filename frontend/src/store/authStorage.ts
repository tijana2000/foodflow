import type { AuthResponse } from '../types/authTypes';

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

const isTokenUsable = (token: string): boolean => {
    try {
        const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        const { exp } = JSON.parse(atob(payload));
        return typeof exp === 'number' && exp * 1000 > Date.now();
    } catch {
        return false;
    }
};

export const saveSession = ({ token, user }: AuthResponse) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
};

export const loadSession = (): AuthResponse | null => {
    const token = localStorage.getItem(TOKEN_KEY);
    const user = localStorage.getItem(USER_KEY);

    if (token && user && isTokenUsable(token)) {
        try {
            return { token, user: JSON.parse(user) };
        } catch {
            // Corrupted data: fall through and start logged out.
        }
    }
    clearSession();
    return null;
};
