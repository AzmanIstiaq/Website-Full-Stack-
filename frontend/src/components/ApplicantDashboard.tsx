import { useEffect, useState } from "react";
import { useAuth } from "../context/Authentication";
import Head from "next/head";
import Image from "next/image";
import ApplicantCard from "./ApplicantCard";
import { Application, ApplicationInput, Course } from "../types/types";
import { applicationApi } from "../services/api";
import { courseApi } from "../services/api";
import Profile from "./Profile";

export default function ApplicantDashboard() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [selectedSemester, setSelectedSemester] = useState<string | null>(null);
  const [selectedCourseID, setSelectedCourseID] = useState<number | null>(null);
  const [error, setError] = useState("");

  const [form, setForm] = useState<Omit<ApplicationInput, "applicantID" | "courseID">>({ // https://medium.com/@ignatovich.dm/typescript-utility-types-pick-omit-partial-and-more-ae2a46f020a5
    position: null,
    availability: null,
    workExperience: "",
    skills: [],
    academicCredentials: "",
  });

  useEffect(() => { // gets all courses from api 
    const fetchCourses = async () => {
      const data = await courseApi.getAllCourses();
      setCourses(data);
    };
    fetchCourses();
  }, []);

  useEffect(() => { // gets all applications by the applicant logged in
    const fetchApplications = async () => {
      const allApplications = await applicationApi.getAllApplications();
      const userApplications = allApplications.filter(
        (app: Application) => app.applicant.userID === user?.userID
      );
      setApplications(userApplications);
    };
    if (user?.userType === "Applicant") {
      fetchApplications();
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({
      ...f, // loads previous data
      [name]: name === "skills" ? value.split(",").map((s) => s.trim()) : value, // defines variable name as being equal to 'name' to assign 'value' to, except 'skills', converts into array first.
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => { // form submission
    e.preventDefault();
    setError("");

    // checks for null inputs
    if (!selectedCourseID || !form.position || !form.availability || !form.workExperience || !form.skills.length || !form.academicCredentials) {
      setError("Please complete all fields.");
      return;
    }

    const submit: ApplicationInput = { // completes ApplicationInput fields with inputted form data
      applicantID: user!.userID,
      courseID: selectedCourseID,
      ...form,
    };

    try {
      await applicationApi.createApplication(submit); // api call to save application to database
      const updatedApplications = await applicationApi.getAllApplications();
      const filtered = updatedApplications.filter(
        (application: Application) => application.applicant.userID === user!.userID
      );
      setApplications(filtered); // updates applications by logged in applicant

      // clears form after submission
      setForm({
        position: null,
        availability: null,
        workExperience: "",
        skills: [],
        academicCredentials: "",
      });
      setSelectedCourseID(null);
    } catch (err) {
      setError("Failed to submit application.");
    }
  };

  return (
    <>
      <Head>
        <title>My Profile - {user?.userType} | TeachTeam</title>
      </Head>

      <div className="bg-white container mx-auto px-4 py-8 mb-20">
        <h1 className="text-3xl font-bold mb-8">Welcome, {user?.firstName}!</h1>
        <div className="flex container justify-between">
          <div className="bg-white p-6 rounded-lg shadow-md mb-8 min-w-150">
            <h2 className="text-xl font-semibold mb-4">Fill in the form below to apply for a Position.</h2>
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="text-sm font-bold text-gray-700">Select Semester:</label>
                <select
                  className="border p-1 rounded ml-3"
                  onChange={(e) => {
                    setSelectedSemester(e.target.value);
                    setSelectedCourseID(null); // Resets selection if semester changes
                  }}
                  value={selectedSemester || ""}
                >
                  <option value="">--Select--</option>
                  {[...new Set(courses.map(course => course.semesterYear))].map(semester => ( // creates Set to force unique values, gets all semesters in courses
                    <option key={semester} value={semester}>
                      {semester}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="text-sm font-bold text-gray-700">Select Course:</label>
                <select
                  className="border p-1 rounded ml-3 min-w-86"
                  onChange={(e) => setSelectedCourseID(Number(e.target.value))}
                  value={selectedCourseID || ""}
                  disabled={!selectedSemester}
                >
                  <option value="">--Select--</option>
                  {courses
                    .filter(course => course.semesterYear === selectedSemester)
                    .map(course => (
                      <option key={course.courseID} value={course.courseID}>
                        {course.courseCode} {course.courseName}
                      </option>
                    ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="text-sm font-bold text-gray-700">Position Type:</label>
                <select className="border p-1 rounded ml-3" name="position" value={form.position || ""} onChange={handleChange}>
                  <option value="">--Select--</option>
                  <option value="Tutor">Tutor</option>
                  <option value="Lab Assistant">Lab Assistant</option>
                </select>
              </div>

              <div className="mb-4">
                <label className="text-sm font-bold text-gray-700">Availability:</label>
                <select className="border p-1 rounded ml-3" name="availability" value={form.availability || ""} onChange={handleChange}>
                  <option value="">--Select--</option>
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                </select>
              </div>

              <label className="block text-sm font-bold text-gray-700 mb-2">Previous Work Experience:</label>
              <textarea name="workExperience" value={form.workExperience} onChange={handleChange} className="w-full border rounded p-2 mb-4" required />

              <label className="block text-sm font-bold text-gray-700 mb-2">Relevant Skills (comma separated):</label>
              <textarea name="skills" value={form.skills.join(", ")} onChange={handleChange} className="w-full border rounded p-2 mb-4" required />

              <label className="block text-sm font-bold text-gray-700 mb-2">Academic Credentials:</label>
              <textarea name="academicCredentials" value={form.academicCredentials} onChange={handleChange} className="w-full border rounded p-2 mb-4" required />

              <button type="submit" className="hover:cursor-pointer bg-teal-500 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded">
                Submit Application
              </button>
            </form>
          </div>

          <Profile />
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Applications You Have Submitted</h2>
          <div className="space-y-4">
            {applications.length === 0 ? (
              <p className="text-black">No submissions yet. Submit an application using the form above.</p>
            ) : (
              applications.map((app) => (
                <div key={app.applicationID} className="p-4 border rounded m-2 w-auto">
                  <ApplicantCard applicant={app} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}