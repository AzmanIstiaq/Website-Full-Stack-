import { useState, useEffect } from "react";
import { useAuth } from "../context/Authentication";
import Head from "next/head";
import { ApplicantForm, APPLICANTS } from "../types/applicantForm";
import Image from "next/image";
import ApplicantCard from "./ApplicantCard";

// form design modeled using week4/activity3 Lab resource 'forum.tsx'

export default function ApplicantPage() {
  const { user } = useAuth();
  const [applicants, setApplicants] = useState<ApplicantForm[]>([]);
  const [course, setCourse] = useState("");
  const [position, setPosition] = useState("");
  const [availability, setAvailability] = useState("");
  const [workExperience, setWorkExperience] = useState("");
  const [academicCreds, setAcademicCreds] = useState("");
  const [skills, setSkills] = useState("");
  const [error, setError] = useState("");
  const [filteredApplicants, setFilteredApplicants] = useState<ApplicantForm[]>([]);


  if (!user) {
    return null;
  }

  useEffect(() => {
    //localStorage.removeItem("applicants");
    const storedApplicants = localStorage.getItem("applicants");

    if (!storedApplicants) {
      localStorage.setItem("applicants", JSON.stringify(APPLICANTS));
      setApplicants(APPLICANTS);
    } else {
      setApplicants(JSON.parse(storedApplicants));
    }

  }, []);


  useEffect(() => {

    const checkApplicants = JSON.stringify(applicants);

    if (checkApplicants != "[]") {
      localStorage.setItem("applicants", JSON.stringify(applicants));
    }
  }, [applicants]);



  useEffect(() => {
    const result = applicants.filter((applicant) => {

      return (
        applicant.user.includes(user.userName)
      );
    });

    setFilteredApplicants(result);
  }, [applicants]);





  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!course || !position || !availability || !workExperience.trim() || !skills.trim() || !academicCreds.trim()) {
      setError("Please fill/Select all fields");
      return;
    }

    const newApplicant: ApplicantForm = {
      id: applicants.length + 1,
      user: user!.userName,
      course: course,
      position: position,
      availability: availability,
      workExperience: workExperience.trim(),
      skills: skills.trim(),
      academicCreds: academicCreds.trim(),
      createdAt: new Date().toLocaleDateString(),

    };

    setApplicants([newApplicant, ...applicants]);

    // Clear form
    setCourse("");
    setPosition("");
    setAvailability("");
    setWorkExperience("");
    setSkills("");
    setAcademicCreds("");
  };



  return (
    <>
      <Head>
        <title>My Profile - {user.userType} | TeachTeam</title>
      </Head>

      <div className="bg-white container mx-auto px-4 py-8 mb-20">
        <h1 className="text-3xl font-bold mb-8">Welcome, {user.firstName}!</h1>
        <div className="flex container justify-between">
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <h2 className="text-xl font-semibold mb-4">Fill in the form below to apply for a Position.</h2>
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className=" text-gray-700 text-sm font-bold mb-2">
                  Select from one of the availible courses:
                </label>
                <select className="border p-1 rounded ml-3" onChange={(e) => setCourse(e.target.value)} value={course}>
                  <option value="">--Please make a selection--</option>
                  <option value="COSC8375 Full Stack Development">COSC8375 Full Stack Development</option>
                  <option value="COSC2648 Blockchain Fundamentals">COSC2648 Blockchain Fundamentals</option>
                  <option value="COSC7593 Programming 1">COSC7593 Programming 1</option>
                  <option value="COSC7593 Practical Data Science">COSC7593 Practical Data Science</option>
                </select>
                <h1 className="text-xs"><br /></h1>
                <label className=" text-gray-700 text-sm font-bold ">
                  Position type:
                </label>
                <select className="border p-1 rounded ml-3" onChange={(e) => setPosition(e.target.value)} value={position}>
                  <option value="">--Please make a selection--</option>
                  <option value="Tutor">Tutor</option>
                  <option value="Lab Assistant">Lab Assistant</option>
                </select>
                <h1 className="text-xs"><br /></h1>
                <label className=" text-gray-700 text-sm font-bold ">
                  Availability:
                </label>
                <select className=" border p-1 rounded ml-3" onChange={(e) => setAvailability(e.target.value)} value={availability} >
                  <option value="">--Please make a selection--</option>
                  <option value="Full time">Full time</option>
                  <option value="Part time">Part time</option>
                </select>
                <label className="block text-gray-700 text-sm font-bold mb-2 mt-4">
                  List your Previous Work Experience:
                </label>
                <textarea
                  value={workExperience}
                  onChange={(e) => setWorkExperience(e.target.value)}
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-black  focus:outline-none focus:shadow-outline h-16"
                  required
                />
              </div>

              <label className="block text-gray-700 text-sm font-bold mb-2">
                List your Relevant Skills:
              </label>
              <textarea
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                className="mb-4 shadow appearance-none border rounded w-full py-2 px-3 text-black focus:outline-none focus:shadow-outline h-16"
                required
              />
              <label className="block text-gray-700 text-sm font-bold mb-2">
                List your Academic Credentials:
              </label>
              <textarea
                value={academicCreds}
                onChange={(e) => setAcademicCreds(e.target.value)}
                className="mb-4 shadow appearance-none border rounded w-full py-2 px-3 text-black focus:outline-none focus:shadow-outline h-16"
                required
              />

              <button
                type="submit"
                className="hover:cursor-pointer bg-teal-500 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              >
                Submit Application
              </button>
            </form>
          </div>
          <div className="flex-col justify-center items-center ">
            <div className="block">
              <Image
                src="/user.png"
                width={300}
                height={300}
                alt="userprofile"
              />
            </div>
            <h1 className="font-bold underline mt-3 text-center" >My Profile</h1>
            <h1 className=" mt-3" ><b>Username:</b> {user.userName}</h1>
            <h1 className=" mt-2" ><b>Position:</b> {user.userType}</h1>
          </div>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4">Applications you have submitted</h2>
          <div className="space-y-4 ">
            {filteredApplicants.map((applicant) => (
              <div className="flex flex-wrap">
                <div key={applicant.id} className="p-4 border rounded m-2 w-auto">
                  <ApplicantCard applicant={applicant} />
                </div>
              </div>
            ))}
            {filteredApplicants.length === 0 && (
              <p className="text-black">
                No submissions yet. submit an application, using the form above.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
