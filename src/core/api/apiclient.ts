import axios, {
    type AxiosError,
    type AxiosInstance,
    type AxiosRequestConfig,
    type AxiosResponse,
    type InternalAxiosRequestConfig,
} from "axios";
import { ErrorCode, ErrorMessage } from "../error/errors";

export interface ApiResponse<T> {
    data: T;
    status: number;
    statusText: string;
}

export const createApiClient = (baseURL?: string) => {
    const client: AxiosInstance = axios.create({
        baseURL:
            baseURL || process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
        timeout: 10000,
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
    });

    // Interceptors para request
    client.interceptors.request.use(
        (config: InternalAxiosRequestConfig) => {
            // Aquí puedes agregar tokens de autenticación si es necesario
            // const token = localStorage.getItem('token');
            // if (token) {
            //     config.headers.Authorization = `Bearer ${token}`;
            // }
            return config;
        },
        (error: AxiosError) => {
            return Promise.reject(error);
        },
    );

    // Interceptors para response
    client.interceptors.response.use(
        (response: AxiosResponse) => {
            return response;
        },
        (error: AxiosError) => {
            if (error && typeof error === "object" && "response" in error) {
                const axiosError = error as {
                    response?: { status: number; data: { message?: string } };
                };
                if (axiosError.response?.status === 401) {
                    throw new Error(
                        axiosError.response?.data?.message || "No autorizado",
                    );
                } else if (axiosError.response?.status === 404) {
                    throw new Error(
                        axiosError.response?.data?.message || "Recurso no encontrado",
                    );
                } else if (
                    axiosError.response?.status &&
                    axiosError.response.status >= 500
                ) {
                    throw new Error(ErrorMessage.GENERAL_ERROR);
                }

                if (axios.isAxiosError(error)) {
                    if (error.code === ErrorCode.ECONNABORTED) {
                        throw new Error(ErrorMessage.ECONNABORTED);
                    }
                    if (error.code === ErrorCode.ERR_NETWORK) {
                        throw new Error(ErrorMessage.ERR_NETWORK);
                    }
                    if (error.code === ErrorCode.ERR_BAD_REQUEST) {
                        throw new Error(ErrorMessage.ERR_BAD_REQUEST);
                    }
                    throw new Error(ErrorMessage.GENERAL_ERROR);
                }
            }
            return Promise.reject(error);
        },
    );

    return {
        get: async <T>(
            url: string,
            config?: AxiosRequestConfig,
        ): Promise<ApiResponse<T>> => {
            const response = await client.get<T>(url, config);
            return {
                data: response.data,
                status: response.status,
                statusText: response.statusText,
            };
        },

        post: async <T>(
            url: string,
            data?: unknown,
            config?: AxiosRequestConfig,
        ): Promise<ApiResponse<T>> => {
            const response = await client.post<T>(url, data, config);
            return {
                data: response.data,
                status: response.status,
                statusText: response.statusText,
            };
        },

        put: async <T>(
            url: string,
            data?: unknown,
            config?: AxiosRequestConfig,
        ): Promise<ApiResponse<T>> => {
            const response = await client.put<T>(url, data, config);
            return {
                data: response.data,
                status: response.status,
                statusText: response.statusText,
            };
        },

        patch: async <T>(
            url: string,
            data?: unknown,
            config?: AxiosRequestConfig,
        ): Promise<ApiResponse<T>> => {
            const response = await client.patch<T>(url, data, config);
            return {
                data: response.data,
                status: response.status,
                statusText: response.statusText,
            };
        },

        delete: async <T>(
            url: string,
            config?: AxiosRequestConfig,
        ): Promise<ApiResponse<T>> => {
            const response = await client.delete<T>(url, config);
            return {
                data: response.data,
                status: response.status,
                statusText: response.statusText,
            };
        },

        // Métodos de configuración
        setBaseURL: (newBaseURL: string): void => {
            client.defaults.baseURL = newBaseURL;
        },

        setHeader: (key: string, value: string): void => {
            client.defaults.headers.common[key] = value;
        },

        removeHeader: (key: string): void => {
            delete client.defaults.headers.common[key];
        },
    };
};

export const apiClient = createApiClient();
