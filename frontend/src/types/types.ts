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
export type PositionType = "Tutor" | "Lab Assistant";
export type AvailabilityType = "Full Time" | "Part Time";

export interface Application {
    applicationID: number;
    applicant: Applicant;
    course: Course;
    position: PositionType;
    availability: AvailabilityType;
    workExperience: string;
    skills: string[];
    academicCredentials: string;
    createdAt: string;
    comments?: Comment[];
}

// Comment
export interface Comment {
    commentID: number;
    lecturer: Lecturer;
    application: Application;
    content: string;
    createdAt: string;
}

