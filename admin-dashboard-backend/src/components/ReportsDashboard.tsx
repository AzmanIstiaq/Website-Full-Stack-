import React from "react";
import { gql, useQuery } from "@apollo/client";

const GET_REPORTS = gql`
  query {
    candidatesInMoreThanThreeCourses {
      userID
      firstName
      lastName
      email
    }
    unselectedCandidates {
      userID
      firstName
      lastName
      email
    }
    selectedCandidatesByCourse {
      course {
        courseCode
        courseName
        semesterYear
      }
      selectedCandidates {
        userID
        firstName
        lastName
        email
      }
    }
  }
`;

export default function ReportsDashboard() {
  const { data, loading, error } = useQuery(GET_REPORTS);

  if (loading) return <p>Loading reports...</p>;
  if (error) return <p>Error loading reports</p>;

  return (
    <div>
      <h3>Selected Candidates by Course</h3>
      {data.selectedCandidatesByCourse.map((entry: any) => (
        <div key={entry.course.courseCode}>
          <strong>
            {entry.course.courseCode} - {entry.course.courseName} ({entry.course.semesterYear})
          </strong>
          {entry.selectedCandidates.length > 0 ? (
            entry.selectedCandidates.map((c: any) => (
              <div key={c.userID}>
                {c.firstName} {c.lastName} ({c.email})
              </div>
            ))
          ) : (
            <div>No selected candidates</div>
          )}
        </div>
      ))}

      <h3>Candidates in More Than 3 Courses</h3>
      {data.candidatesInMoreThanThreeCourses.map((c: any) => (
        <div key={c.userID}>
          {c.firstName} {c.lastName} ({c.email})
        </div>
      ))}

      <h3>Unselected Candidates</h3>
      {data.unselectedCandidates.map((c: any) => (
        <div key={c.userID}>
          {c.firstName} {c.lastName} ({c.email})
        </div>
      ))}
    </div>
  );
}
