// base User
export interface User {
    firstName: string;
    lastName: string;
    email: string;
    userName: string;
    password: string;
}

// Applicant
export interface Applicant extends User {
    userID: number;
    userType: "Applicant";
    applications?: Application[];
}

// Lecturer
export interface Lecturer extends User {
    userID: number;
    userType: "Lecturer";
    courses?: Course[];
    comments?: Comment[];
}

// Course
export interface Course {
    courseID: number;
    courseCode: string;
    semesterYear: string;
    courseName: string;
    lecturers?: Lecturer[];
    applications?: Application[];
}

// Application
export type PositionType = "Tutor" | "Lab Assistant" | null;
export type AvailabilityType = "Full Time" | "Part Time" | null;

export interface Application {
    applicationID: number;
    applicant: Applicant;
    course: Course;
    position: PositionType;
    availability: AvailabilityType;
    workExperience: string;
    skills: string[];
    academicCredentials: string;
    createdAt: Date;
    comments?: Comment[];
}

// application input
export interface ApplicationInput {
    applicantID: number;
    courseID: number;
    position: PositionType;
    availability: AvailabilityType;
    workExperience: string;
    skills: string[];
    academicCredentials: string;
}

// Comment
export interface Comment {
    commentID: number;
    lecturer: Lecturer;
    application: Application;
    content: string;
    createdAt: Date;
}