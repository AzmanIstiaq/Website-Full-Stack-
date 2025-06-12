import axios from "axios";
import { Applicant, Lecturer, Course, Application, Comment } from "../types/types";

// api code modeled using week8/activity1 Lab resource 'api.ts'

export const api = axios.create({
    baseURL: "http://localhost:3001/api",
});

type User = Applicant | Lecturer;
// authentication api
export const authApi = {
    login: async (userName: string, password: string, userType: "Applicant" | "Lecturer"): Promise<{ success: boolean; message?: string; user?: User }> => {
        try {
            const response = await api.post("/login", { userName, password, userType });
            return { success: true, user: response.data };
        } catch (error: unknown) {
            // allows passing backend generated error messages through to frontend.
            const message = (error as { response?: { data?: { message?: string } } })?.response?.data?.message || "Login failed, please try again."; // formatting solves build error
            return { success: false, message };
        }
    },
};

// Applicant api
export const applicantApi = {
    getAllApplicants: async (): Promise<Applicant[]> => { // https://medium.com/@ignatovich.dm/creating-a-type-safe-api-client-with-typescript-and-react-ce1b82bf8b9b
        const response = await api.get("/applicants");
        return response.data;
    },

    getApplicantById: async (id: number): Promise<Applicant> => {
        const response = await api.get(`/applicants/${id}`);
        return response.data;
    },

    createApplicant: async (applicant: Partial<Applicant>): Promise<Applicant> => {
        const response = await api.post("/applicants", applicant);
        return response.data;
    },

    updateApplicant: async (id: number, applicant: Partial<Applicant>): Promise<Applicant> => {
        const response = await api.put(`/applicants/${id}`, applicant);
        return response.data;
    },

    deleteApplicant: async (id: number): Promise<void> => {
        await api.delete(`/applicants/${id}`);
    },
};

// Lecturer api

export const lecturerApi = {
    getAllLecturers: async (): Promise<Lecturer[]> => {
        const response = await api.get("/lecturers");
        return response.data;
    },

    getLecturerById: async (id: number): Promise<Lecturer> => {
        const response = await api.get(`/lecturers/${id}`);
        return response.data;
    },

    createLecturer: async (lecturer: Partial<Lecturer>): Promise<Lecturer> => {
        const response = await api.post("/lecturers", lecturer);
        return response.data;
    },

    updateLecturer: async (id: number, lecturer: Partial<Lecturer>): Promise<Lecturer> => {
        const response = await api.put(`/lecturers/${id}`, lecturer);
        return response.data;
    },

    deleteLecturer: async (id: number): Promise<void> => {
        await api.delete(`/lecturers/${id}`);
    },
};

// Course api
export const courseApi = {
    getAllCourses: async (): Promise<Course[]> => {
        const response = await api.get("/courses");
        return response.data;
    },

    getCourseById: async (id: number): Promise<Course> => {
        const response = await api.get(`/courses/${id}`);
        return response.data;
    },
};

// Application api
export const applicationApi = {
    getAllApplications: async (): Promise<Application[]> => {
        const response = await api.get("/applications");
        return response.data;
    },

    getApplicationById: async (id: number): Promise<Application> => {
        const response = await api.get(`/applications/${id}`);
        return response.data;
    },

    createApplication: async (application: Partial<Application>): Promise<Application> => {
        const response = await api.post("/applications", application);
        return response.data;
    },

    deleteApplication: async (id: number): Promise<void> => {
        await api.delete(`/applications/${id}`);
    },
};

// Comment api

export const commentApi = {
    getAllComments: async (): Promise<Comment[]> => {
        const response = await api.get("/comments");
        return response.data;
    },

    getCommentById: async (id: number): Promise<Comment> => {
        const response = await api.get(`/comments/${id}`);
        return response.data;
    },

    createComment: async (comment: Partial<Comment>): Promise<Comment> => {
        const response = await api.post("/comments", comment);
        return response.data;
    },

    updateComment: async (id: number, comment: Partial<Comment>): Promise<Comment> => {
        const response = await api.put(`/comments/${id}`, comment);
        return response.data;
    },

    deleteComment: async (id: number): Promise<void> => {
        await api.delete(`/comments/${id}`);
    },
};