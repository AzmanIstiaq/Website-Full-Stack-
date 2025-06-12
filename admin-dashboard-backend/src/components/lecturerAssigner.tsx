import React, { useState } from "react";
import { gql, useMutation } from "@apollo/client";

const ASSIGN_LECTURER = gql`
  mutation AssignLecturer($courseID: ID!, $lecturerUserID: ID!) {
    assignLecturer(courseID: $courseID, lecturerUserID: $lecturerUserID)
  }
`;

export default function LecturerAssigner() {
  const [courseID, setCourseID] = useState("");
  const [lecturerID, setLecturerID] = useState("");
  const [assignLecturer] = useMutation(ASSIGN_LECTURER);

  const handleAssign = async () => {
    await assignLecturer({ variables: { courseID, lecturerUserID: lecturerID } });
    alert("Lecturer assigned");
  };

  return (
    <div>
      <h3>Assign Lecturer to Course</h3>
      <input placeholder="Course ID" onChange={(e) => setCourseID(e.target.value)} />
      <input placeholder="Lecturer User ID" onChange={(e) => setLecturerID(e.target.value)} />
      <button onClick={handleAssign}>Assign</button>
    </div>
  );
}
