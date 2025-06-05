export type ApplicantForm = {
  id: number;
  user: string;
  course: string;
  position: string;
  availability: string;
  workExperience: string;
  skills: string;
  academicCreds: string;
  createdAt: string;
};

export const APPLICANTS: ApplicantForm[] = [
  { id: 1, user: "bob", course: "COSC8375 Full Stack Development", position: "Tutor", availability: "Full Time", skills: "Java, SQL", academicCreds: "MSc Software Engineering", workExperience: "", createdAt: "4/13/2025" },
  { id: 2, user: "craig", course: "COSC8375 Full Stack Development", position: "Tutor", availability: "Full Time", skills: "Python, Machine Learning", academicCreds: "PhD Artificial Intelligence", workExperience: "", createdAt: "4/12/2025" },
  { id: 3, user: "stacy", course: "COSC2648 Blockchain Fundamentals", position: "Lab Assistant", availability: "Part Time", skills: "Node.js, JavaScript", academicCreds: "MSc Computer Science", workExperience: "", createdAt: "4/11/2025" },
  { id: 4, user: "Lean", course: "COSC7593 Programming 1", position: "Tutor", availability: "Full Time", skills: "Node.js, Tailwind", academicCreds: "BSc Computer Science", workExperience: "", createdAt: "4/10/2025" },
];