import React, { useState } from "react";
import { gql, useMutation } from "@apollo/client";

const ADD_COURSE = gql`
  mutation AddCourse($courseCode: String!, $courseName: String!, $semesterYear: String!) {
    addCourse(courseCode: $courseCode, courseName: $courseName, semesterYear: $semesterYear) {
      courseID
      courseCode
      courseName
      semesterYear
    }
  }
`;

const DELETE_COURSE = gql`
  mutation DeleteCourse($id: ID!) {
    deleteCourse(id: $id)
  }
`;

export default function CourseManager() {
  const [courseCode, setCourseCode] = useState("");
  const [courseName, setCourseName] = useState("");
  const [semesterYear, setSemesterYear] = useState("");
  const [deleteId, setDeleteId] = useState("");
  const [addCourse] = useMutation(ADD_COURSE);
  const [deleteCourse] = useMutation(DELETE_COURSE);

  const handleAdd = async () => {
    await addCourse({ variables: { courseCode, courseName, semesterYear } });
    alert("Course added");
  };

  const handleDelete = async () => {
    await deleteCourse({ variables: { id: deleteId } });
    alert("Course deleted");
  };

  return (
    <div>
      <h3>Add Course</h3>
      <input placeholder="Course Code" onChange={(e) => setCourseCode(e.target.value)} />
      <input placeholder="Course Name" onChange={(e) => setCourseName(e.target.value)} />
      <input placeholder="Semester Year" onChange={(e) => setSemesterYear(e.target.value)} />
      <button onClick={handleAdd}>Add</button>

      <h3>Delete Course</h3>
      <input placeholder="Course ID" onChange={(e) => setDeleteId(e.target.value)} />
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}
