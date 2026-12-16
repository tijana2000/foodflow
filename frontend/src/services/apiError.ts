import axios from 'axios';

// The backend sends either { status, error, message } or, for validation
// errors, a map of field names to messages.
export const getErrorMessage = (error: unknown, fallback: string): string => {
    if (!axios.isAxiosError(error)) {
        return fallback;
    }
    if (!error.response) {
        return 'Cannot reach the server. Please try again later.';
    }

    const { status, data } = error.response;
    if (status >= 500 || !data || typeof data !== 'object') {
        return fallback;
    }
    if (typeof data.message === 'string') {
        return data.message;
    }
    if (status === 400) {
        const messages = Object.values(data).filter((value) => typeof value === 'string');
        return messages.join('. ') || fallback;
    }
    return fallback;
};
