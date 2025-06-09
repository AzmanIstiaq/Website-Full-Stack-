import RankingInput from "./Ranking";
import { Application } from "../types/types";
import { useAuth } from "../context/Authentication";

const ApplicantCard = ({ applicant }: { applicant: Application }) => {
  const { user } = useAuth();

  return (
    <div className="border p-4 mb-4 rounded shadow">
      <h3 className="font-semibold">{applicant.applicant.firstName} {applicant.applicant.lastName}</h3>
      <p>Course: {applicant.course.courseCode} {applicant.course.courseName}</p>
      <p>Availability: {applicant.availability}</p>
      <p>Skills: {applicant.skills.join(", ")}</p>
      <p>Credentials: {applicant.academicCredentials}</p>
      <p>Position: {applicant.position}</p>

      {user?.userType === "Lecturer" && (
        <RankingInput applicantID={applicant.applicationID} lecturerID={user.userID} />
      )}
    </div>
  );
}

export default ApplicantCard;