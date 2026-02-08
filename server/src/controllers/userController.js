import pool from "../config/database.js";
import { errorResponse, successResponse } from "../utils/apiResponse.js";

export const createUser = async (req, res) => {
    let connection;
    try {
        const { name, age } = req.body;
        console.log(name, age)
        if (!name) {
            return res.status(400).json(errorResponse("Name is required"));
        }

        const ageNumber = age ? Number(age) : 0;
        if (Number.isNaN(ageNumber)) {
            return res.status(400).json(errorResponse("Age must be a number"));
        }

        connection = await pool.getConnection();

        const [result] = await connection.query(
            "INSERT INTO users (name, age) VALUES (?, ?)",
            [name, ageNumber]
        );

        if (result.affectedRows === 0) {
            return res.status(500).json(errorResponse("Failed to create user"));
        }

        res.status(201).json(
            successResponse(
                { id: result.insertId, name, age: ageNumber },
                "User created successfully!"
            )
        );
    } catch (error) {
        res.status(500).json(
            errorResponse(
                "Error creating user",
                error instanceof Error ? error.message : "Unknown error"
            )
        );
    } finally {
        if (connection) connection.release();
    }
};


export const getAllUsers = async (req, res) => {
    let connection;
    try {
        connection = await pool.getConnection();
        const [rows] = await connection.query("SELECT * FROM users");
        res.status(200).json(successResponse(rows, "User retrieved successfully!"))
    } catch (error) {
        res.status(500).json(errorResponse("Error", error instanceof Error ? error.message : "Unknown error"));
    } finally {
        if (connection) connection.release();
    }
}

export const getUserById = async (req, res) => {
    let connection;

    try {
        const { id } = req.params;

        connection = await pool.getConnection();
        const [rows] = await connection.query("SELECT * FROM users WHERE id = ?", [id]);

        if (rows.length === 0) {
            return res.status(404).json(errorResponse("User not found"));
        }

        res.status(200).json(successResponse(rows, "User retrieved successfully!"))

    } catch (error) {
        res.status(500).json(errorResponse("Error", error instanceof Error ? error.message : "Unknown error"));
    } finally {
        if (connection) connection.release();
    }
}

export const updateUser = async (req, res) => {
    let connection;

    try {
        const userId = Number(req.params.id);
        const { name, age } = req.body;

        if (Number.isNaN(userId)) {
            return res.status(400).json(errorResponse("Invalid user ID"));
        }

        if (!name) {
            return res.status(400).json(errorResponse("Name is required"));
        }

        connection = await pool.getConnection();

        const [result] = await connection.query(
            "UPDATE users SET name = ?, age = ? WHERE id = ?",
            [name, age ?? 0, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json(errorResponse("User not found"));
        }

        res.status(200).json(
            successResponse(null, "User updated successfully")
        );
    } catch (error) {
        res.status(500).json(
            errorResponse(
                "Error updating user",
                error instanceof Error ? error.message : "Unknown error"
            )
        );
    } finally {
        if (connection) connection.release();
    }
};

export const deleteUser = async (req, res) => {
    let connection;

    try {
        const { id } = req.params;

        connection = await pool.getConnection();
        const [currentUser] = await connection.query("SELECT * FROM users WHERE id = ?", [id]);

        if (currentUser.length === 0) {
            return res.status(400).json(errorResponse("User not found"));
        }

        const [result] = await connection.query("DELETE FROM users WHERE id = ?", [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json(errorResponse("User not found"));
        }

        res.status(200).json(successResponse("User deleted successfully!"))

    } catch (error) {
        res.status(500).json(errorResponse("Error", error instanceof Error ? error.message : "Unknown error"));
    } finally {
        if (connection) connection.release();
    }
}