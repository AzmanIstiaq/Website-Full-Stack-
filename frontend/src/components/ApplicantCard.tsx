import RankingInput from "./Ranking";
import { ApplicantForm } from "../types/applicantForm";
import { useAuth } from "../context/Authentication";

const ApplicantCard = ({ applicant }: { applicant: ApplicantForm }) => {
  const { user } = useAuth();

  return (
    <div className="border p-4 mb-4 rounded shadow">
      <h3 className="font-semibold">{applicant.user}</h3>
      <p>Course: {applicant.course}</p>
      <p>Availability: {applicant.availability}</p>
      <p>Skills: {applicant.skills}</p>
      <p>Credentials: {applicant.academicCreds}</p>

      {user?.role === "Lecturer" && (
        <RankingInput applicantID={applicant.id} lecturerID={user.id} />
      )}
    </div>
  );
}

export default ApplicantCard;