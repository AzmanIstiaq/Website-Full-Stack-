import React, { useState } from "react";
import { gql, useMutation } from "@apollo/client";

const BLOCK = gql`
  mutation BlockCandidate($applicantUserID: ID!) {
    blockCandidate(applicantUserID: $applicantUserID)
  }
`;

const UNBLOCK = gql`
  mutation UnblockCandidate($applicantUserID: ID!) {
    unblockCandidate(applicantUserID: $applicantUserID)
  }
`;

export default function CandidateBlocker() {
  const [userID, setUserID] = useState("");
  const [blockCandidate] = useMutation(BLOCK);
  const [unblockCandidate] = useMutation(UNBLOCK);

  return (
    <div>
      <h3>Block or Unblock Candidate</h3>
      <input placeholder="Applicant User ID" onChange={(e) => setUserID(e.target.value)} />
      <button onClick={() => blockCandidate({ variables: { applicantUserID: userID } })}>Block</button>
      <button onClick={() => unblockCandidate({ variables: { applicantUserID: userID } })}>Unblock</button>
    </div>
  );
}
