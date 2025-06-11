import React, { useState } from "react";
import { useLazyQuery, gql } from "@apollo/client";

// GraphQL Query matching your updated backend schema
const FILTER_APPLICATIONS = gql`
  query FilterApplications($name: String, $sessionType: String, $availability: String, $skill: String) {
    filterApplications(name: $name, sessionType: $sessionType, availability: $availability, skill: $skill) {
      applicationID
      applicant {
        firstName
        lastName
        email
      }
      course {
        name
      }
      position
      availability
      skills
      academicCredentials
      workExperience
      createdAt
    }
  }
`;


const ApplicationFilter: React.FC = () => {
  const [filters, setFilters] = useState({
    name: "",
    sessionType: "",
    availability: "",
    skill: "",
  });

  const [loadApplications, { called, loading, data }] = useLazyQuery(FILTER_APPLICATIONS);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSearch = () => {
    loadApplications({ variables: filters });
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Filter Applications</h2>
      <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem", flexWrap: "wrap" }}>
        <input
          name="name"
          placeholder="Applicant Name"
          value={filters.name}
          onChange={handleChange}
        />
        <input
          name="sessionType"
          placeholder="Session Type"
          value={filters.sessionType}
          onChange={handleChange}
        />
        <input
          name="availability"
          placeholder="Availability"
          value={filters.availability}
          onChange={handleChange}
        />
        <input
          name="skill"
          placeholder="Skill"
          value={filters.skill}
          onChange={handleChange}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p>Loading...</p>}

      {data && data.filterApplications.length > 0 && (
        <table border={1} cellPadding={6} style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>App ID</th>
              <th>Applicant</th>
              <th>Email</th>
              <th>Course</th>
              <th>Position</th>
              <th>Availability</th>
              <th>Skills</th>
              <th>Credentials</th>
              <th>Experience</th>
              <th>Submitted</th>
            </tr>
          </thead>
          <tbody>
            {data.filterApplications.map((app: any) => (
              <tr key={app.applicationID}>
                <td>{app.applicationID}</td>
                <td>{app.applicant.firstName} {app.applicant.lastName}</td>
                <td>{app.applicant.email}</td>
                <td>{app.course?.name || "N/A"}</td>
                <td>{app.position}</td>
                <td>{app.availability}</td>
                <td>{app.skills}</td>
                <td>{app.academicCredentials}</td>
                <td>{app.workExperience}</td>
                <td>{new Date(app.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {called && !loading && data?.filterApplications?.length === 0 && (
        <p>No applications found.</p>
      )}
    </div>
  );
};

export default ApplicationFilter;
