import { useState, useEffect } from "react";
import { useAuth } from "../context/Authentication";
import ApplicantCard from "./ApplicantCard";
import Profile from "./Profile";
import RankBarChart from "@/components/RankBarChart";
import { Application } from "../types/types";
import { applicationApi } from "@/services/api";

export default function LecturerDashboard() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [applicants, setApplicants] = useState<Application[]>([]);
  const [filteredApplicants, setFilteredApplicants] = useState<Application[]>([]);
  const [sortCriteria, setSortCriteria] = useState("");

  const [showFilter, setShowFilter] = useState(false);
  const [selectedPositions, setSelectedPositions] = useState<string[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const uniqueSkills = Array.from(new Set(applicants.flatMap(app => app.skills.map(skill => skill.toLowerCase())))).sort();

  if (!user) {
    return null;
  }

  // used to fetch information from api
  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        const allApplications = await applicationApi.getAllApplications();
        setApplicants(allApplications);
        setFilteredApplicants(allApplications); // initialize filteredApplicants too
      } catch (err) {
        console.error("Error fetching applicants:", err);
      }
    };

    fetchApplicants();
  }, []);

  //for search
  useEffect(() => {
    const result = applicants.filter((applicant) => {
      const lowercasedSearchTerm = searchTerm.toLowerCase();
      const matchesSearch =
        applicant.applicant.userName.toLowerCase().includes(lowercasedSearchTerm) ||
        applicant.applicant.firstName.toLowerCase().includes(lowercasedSearchTerm) ||
        applicant.applicant.lastName.toLowerCase().includes(lowercasedSearchTerm) ||
        applicant.course.courseCode.toLowerCase().includes(lowercasedSearchTerm) ||
        applicant.course.courseName.toLowerCase().includes(lowercasedSearchTerm) ||
        applicant.availability!.toLowerCase().includes(lowercasedSearchTerm) ||
        applicant.skills.join(", ").toLowerCase().includes(lowercasedSearchTerm) ||
        applicant.position?.toLocaleLowerCase().includes(lowercasedSearchTerm);

      // matchedPosition, matchesAvailability and matchesSkills is for the filter menu.
      const matchesPosition = selectedPositions.length === 0 || (applicant.position && selectedPositions.includes(applicant.position));
      const matchesAvailability = selectedAvailability.length === 0 || (applicant.availability && selectedAvailability.includes(applicant.availability));
      const matchesSkills = selectedSkills.length === 0 || selectedSkills.some((skill) => applicant.skills.map((s) => s.toLowerCase()).includes(skill.toLowerCase()));

      return matchesSearch && matchesPosition && matchesAvailability && matchesSkills;

    });

    // Sorting after filtering
    if (sortCriteria === "course") {
      result.sort((a, b) =>
        `${a.course.courseCode} ${a.course.courseName}`.localeCompare(
          `${b.course.courseCode} ${b.course.courseName}`
        )
      );
    } else if (sortCriteria === "availability") {
      result.sort((a, b) => (a.availability || "").localeCompare(b.availability || ""));
    }

    setFilteredApplicants(result);
  }, [searchTerm, selectedAvailability, selectedPositions, selectedSkills, sortCriteria, applicants]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  const handleSortChange = (criteria: string) => {
    setSortCriteria(criteria);
  };

  // Grouping applicants by course
  // Used ref from: https://stackoverflow.com/questions/49462145/how-to-group-array-of-objects-by-value-in-reactjs-javascript
  const groupApplicantsByCourse = (apps: Application[]) => {
    return apps.reduce((groups, app) => {
      const courseKey = `${app.course.courseCode} ${app.course.courseName}`;
      if (!groups[courseKey]) {
        groups[courseKey] = [];
      }
      groups[courseKey].push(app);
      return groups;
    }, {} as Record<string, Application[]>);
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
          data-testid="search"
          placeholder="Search by name, course, availability, or skills"
          value={searchTerm}
          onChange={handleSearch}
          className="mb-4 p-2 border rounded w-full"
        />

        {/* Sorting Options */}
        <div className="mb-4 flex flex-wrap gap-3">
          <button
            className={`p-2 border rounded ${sortCriteria === 'course' ? 'bg-gray-200' : ''}`}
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
          {/* The code for filtering menu has  been taken from ChatGPT and has been adjusted accordingly */}
          <div className="relative">
            <div>
              <button
                type="button"
                className="p-2 border rounded mr-2"
                onClick={() => setShowFilter(!showFilter)}
              >
                Filter Applicants
                <span className="ml-2">{showFilter ? "▲" : "▼"}</span>
              </button>
            </div>

            {showFilter && (
              <div className="origin-top-right absolute z-10 mt-2 w-[300px] rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 p-4 space-y-4 text-sm max-h-[400px] overflow-y-auto">

                {/* Position Filter */}
                <div className="mb-4">
                  <strong className="block mb-2">Position</strong>
                  {["Tutor", "Lab Assistant"].map((position) => (
                    <label key={position} className="flex items-center space-x-2 mb-1">
                      <input
                        type="checkbox"
                        value={position}
                        checked={selectedPositions.includes(position)}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setSelectedPositions((prev) =>
                            checked ? [...prev, position] : prev.filter((p) => p !== position)
                          );
                        }}
                      />
                      <span>{position}</span>
                    </label>
                  ))}
                </div>

                {/* Availability Filter */}
                <div>
                  <strong className="block mb-2">Availability</strong>
                  {["Full Time", "Part Time"].map((avail) => (
                    <label key={avail} className="flex items-center space-x-2 mb-1">
                      <input
                        type="checkbox"
                        value={avail}
                        checked={selectedAvailability.includes(avail)}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setSelectedAvailability((prev) =>
                            checked ? [...prev, avail] : prev.filter((a) => a !== avail)
                          );
                        }}
                      />
                      <span>{avail}</span>
                    </label>
                  ))}
                </div>

                {/* Skills Filter */}
                <div>
                  <strong className="block mb-2">Skills</strong>
                  {uniqueSkills.map((skill) => (
                    <label key={skill} className="flex items-center space-x-2 mb-1">
                      <input
                        type="checkbox"
                        value={skill}
                        checked={selectedSkills.includes(skill)}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setSelectedSkills((prev) =>
                            checked ? [...prev, skill] : prev.filter((s) => s !== skill)
                          );
                        }}
                      />
                      <span>{skill}</span>
                    </label>
                  ))}
                </div>

                <button
                  className="w-full mt-2 bg-black text-white py-2 rounded hover:bg-gray-800"
                  onClick={() => setShowFilter(false)}
                >
                  Show Results
                </button>
              </div>
            )}
          </div>
        </div>

        {/*rendering applicants grouped by course */}
        {searchTerm ? (
          <div className="flex flex-wrap">
            {filteredApplicants.map((applicant) => (
              <div key={applicant.applicationID} className="p-4 border rounded m-2">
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
                    <div key={applicant.applicationID} className="p-4 border rounded m-2">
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