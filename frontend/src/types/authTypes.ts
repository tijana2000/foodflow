export interface RegistrationRequest {
    fullName: string;
    email: string;
    password: string;
    role: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface User {
    id: number;
    fullName: string;
    email: string;
    active: boolean;
    roles: string[];
}

export interface AuthResponse {
    token: string;
    user: User;
}