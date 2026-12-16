import { API_ROUTES } from '../constants/apiRoutes';
import { apiClient } from './apiClient';
import type { AuthResponse, LoginRequest, RegistrationRequest } from '../types/authTypes';
export const registerUser = async (
    request: RegistrationRequest,
): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
        `${API_ROUTES.AUTH}/register`,
        request,
    );
    return response.data;
};
export const loginUser = async (
    request: LoginRequest,
): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(
        `${API_ROUTES.AUTH}/login`,
        request,
    );
    return response.data;
};