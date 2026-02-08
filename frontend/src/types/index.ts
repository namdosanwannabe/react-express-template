export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
}

export interface User {
    id: number;
    name: string;
    age: number;
}
