import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});

// Automatically attach JWT token
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// GET EMPLOYEES
export const getEmployees = (params = {}) =>
    API.get("/employees", { params });

// ADD EMPLOYEE
export const addEmployee = (data) =>
    API.post("/employees", data);

// UPDATE EMPLOYEE
export const updateEmployee = (id, data) =>
    API.put(`/employees/${id}`, data);

// DELETE EMPLOYEE
export const deleteEmployee = (id) =>
    API.delete(`/employees/${id}`);

export default API;