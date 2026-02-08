import type { AxiosError } from "axios";
import type { ApiResponse, User } from "@/types";
import { apiClient } from "./apiClient";

export const getAllUsers = async () => {
    try {
        const response = await apiClient.get<ApiResponse<User[]>>("/api/users");
        return response.data.data;
    } catch (error) {
        const err = error as AxiosError;

        if (err.response && typeof err.response.data === "string") {
            throw new Error(err.response.data);
        }

        throw new Error("Failed to get users.");
    }
};

export const createUser = async (formData: FormData) => {
    try {
        const response = await apiClient.post<ApiResponse<null>>(
            `/api/users`,
            formData,
        );

        return response.data.data;
    } catch (error) {
        const err = error as AxiosError;

        if (err.response && typeof err.response.data === "string") {
            throw new Error(err.response.data);
        }

        throw new Error("Failed to add users.");
    }
};

export const updateUser = async (data: { id: number; formData: FormData }) => {
    try {
        const response = await apiClient.patch<ApiResponse<null>>(
            `/api/users/${data.id}`,
            data.formData,
        );

        return response.data.data;
    } catch (error) {
        const err = error as AxiosError;

        if (err.response && typeof err.response.data === "string") {
            throw new Error(err.response.data);
        }

        throw new Error("Failed to update users.");
    }
};

export const deleteUser = async (id: number) => {
    try {
        const response = await apiClient.delete<ApiResponse<null>>(
            `/api/users/${id}`,
        );

        return response.data;
    } catch (error) {
        const err = error as AxiosError;

        if (err.response && typeof err.response.data === "string") {
            throw new Error(err.response.data);
        }

        throw new Error("Failed to delete users.");
    }
};
