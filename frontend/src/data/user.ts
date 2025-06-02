//code snippets inspired from week4/activity3 Lab resource 'user.ts'

export type User = {
  id: string;
  username: string;
  password: string;
  role: string;
};

export const USERS_DATA: User[] = [
  { id: "1", username: "andrew", password: "password1", role: "Lecturer" },
  { id: "2", username: "jennifer", password: "password2", role: "Lecturer" },
  { id: "3", username: "bob", password: "password3", role: "Applicant" },
  { id: "4", username: "craig", password: "password4", role: "Applicant" },
  { id: "5", username: "stacy", password: "password5", role: "Applicant" },
  { id: "6", username: "Lean", password: "password6", role: "Applicant" },
];
