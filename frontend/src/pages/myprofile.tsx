import { useAuth } from "../context/Authentication";
import ApplicantDashboard from "../components/ApplicantDashboard";
import Head from "next/head";
// import LecturersPage from "./lecturers";
import LecturerDashboard from "../components/LecturerDashboard";


export default function MyProfilePage() {
  const { user } = useAuth();
  let isApplicant: boolean;
  if (!user) {
    return null;
  }

  if (user.userType == "Applicant") {
    isApplicant = true;
  } else {
    isApplicant = false;
  }

  return (
    <>
      <Head>
        <title>My Profile | TeachTeam</title>
        <meta name="description" content="My Profile" />
      </Head>
      {isApplicant && (
        <ApplicantDashboard />
      )}
      {!isApplicant && (
        <LecturerDashboard />
      )}

    </>
  );
}
