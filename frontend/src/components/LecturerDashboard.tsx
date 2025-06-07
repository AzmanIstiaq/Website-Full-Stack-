import { useState, useEffect } from "react";
import { useAuth } from "../context/Authentication";
import ApplicantCard from "./ApplicantCard";
import Profile from "./Profile";
import RankBarChart from "@/components/RankBarChart";
import { Application } from "../types/types";
// import { useAuth } from "@/context/Authentication";

export default function LecturerDashboard() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [applicants, setApplicants] = useState<Application[]>([]);
  const [filteredApplicants, setFilteredApplicants] = useState<Application[]>([]);
  const [sortCriteria, setSortCriteria] = useState("");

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

  //for search
  useEffect(() => {
    const result = applicants.filter((applicant) => {
      const lowercasedSearchTerm = searchTerm.toLowerCase();
      return (
        applicant.applicant.userName.toLowerCase().includes(lowercasedSearchTerm) ||
        applicant.course.courseCode.toLowerCase().includes(lowercasedSearchTerm) ||
        applicant.course.courseName.toLowerCase().includes(lowercasedSearchTerm) ||
        applicant.availability!.toLowerCase().includes(lowercasedSearchTerm) ||
        applicant.skills.join(", ").toLowerCase().includes(lowercasedSearchTerm)
      );
    });

    // Sorting after filtering
    if (sortCriteria === "course") {
      result.sort((a, b) => a.course.localeCompare(b.course));
    } else if (sortCriteria === "availability") {
      result.sort((a, b) => a.availability!.localeCompare(b.availability!));
    }

    setFilteredApplicants(result);
  }, [searchTerm, sortCriteria]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const handleSortChange = (criteria: string) => {
    setSortCriteria(criteria);
  };

  // Grouping applicants by course
  // Used ref from: https://stackoverflow.com/questions/49462145/how-to-group-array-of-objects-by-value-in-reactjs-javascript
  const groupApplicantsByCourse = (applicants: ApplicantForm[]) => {
    return applicants.reduce((groups, { course, ...rest }) => {
      if (!groups[course]) {
        groups[course] = [];
      }
      groups[course].push({ course, ...rest });
      return groups;
    }, {} as Record<string, ApplicantForm[]>);
  };

  // grouping the searched applicants by course
  const groupedApplicants = groupApplicantsByCourse(filteredApplicants);



  return (

    <div className=" mx-auto container shadow-md ">
      <div className="  p-4 mb-20 ">
        <h1 className="text-3xl font-bold mb-8 mt-8">Welcome, {user.userName}!</h1>
        <Profile />
        <h2 className="mt-5 text-xl font-bold mb-4"> Select Tutor / Lab Assitant Applicants</h2>

        {/* Search Bar  */}
        <input
          type="text"
          placeholder="Search by name, course, availability, or skills"
          value={searchTerm}
          onChange={handleSearch}
          className="mb-4 p-2 border rounded w-full"
        />

        {/* Sorting Options */}
        <div className="mb-4">
          <button
            className={`p-2 border rounded mr-2 ${sortCriteria === 'course' ? 'bg-gray-200' : ''}`}
            onClick={() => handleSortChange("course")}
          >
            Sort by Course
          </button>
          <button
            className={`p-2 border rounded ${sortCriteria === 'availability' ? 'bg-gray-200' : ''}`}
            onClick={() => handleSortChange("availability")}
          >
            Sort by Availability
          </button>
        </div>

        {/*rendering applicants grouped by course */}
        {searchTerm ? (
          <div className="flex flex-wrap">
            {filteredApplicants.map((applicant) => (
              <div key={applicant.id} className="p-4 border rounded m-2">
                <ApplicantCard applicant={applicant} />
              </div>
            ))}
          </div>
        ) : (
          <>
            {Object.keys(groupedApplicants).map((course) => (
              <div key={course} className="mb-6">
                <h3 className="text-lg font-bold mb-2">{course}</h3>
                <div className="flex flex-wrap">
                  {groupedApplicants[course].map((applicant) => (
                    <div key={applicant.id} className="p-4 border rounded m-2">
                      <ApplicantCard applicant={applicant} />
                    </div>
                  ))}
                </div>
              </div>

            ))}
            <div className="mt-6">
              <RankBarChart applicants={applicants} />
            </div>
          </>
        )}
      </div>
    </div>

  );
}