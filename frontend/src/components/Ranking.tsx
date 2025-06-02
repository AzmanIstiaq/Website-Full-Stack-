import { useEffect, useState } from "react";

export type RankingProps = {
  applicantID: number;
  lecturerID: string;
};

export default function Ranking({ applicantID, lecturerID }: RankingProps) {
  //state to set rank
  const [rank, setRank] = useState("");
  //state to add Comment
  const [comment, setComment] = useState("");
  //to store the ranking
  const storageKey = `ranking_${applicantID}_${lecturerID}`;

  //load saved rank from localStorage if available
  useEffect(() => {
    const savedData = localStorage.getItem(storageKey);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setRank(parsed.rank);
      setComment(parsed.comment);
    }
  }, [storageKey]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      applicantID,
      lecturerID,
      rank: Number(rank),
      comment,
    };
    localStorage.setItem(storageKey, JSON.stringify(data));
    //Custom Event
    //Used this as ref: https://dev.to/adrianknapp/managing-application-state-with-custom-events-in-react-a-simple-yet-powerful-approach-ngd#:~:text=Custom%20Events%20are%20part%20of,or%20complex%20state%20management%20libraries.
    window.dispatchEvent(new Event("rankingUpdated"));
    alert("Ranking submitted!");
  };
  return (
    <div className="mt-2">
      <form onSubmit={handleSubmit}>
        <div className="mb-2">
          <input
            type="number"
            min="1"
            max="10"
            placeholder="Ranking (1-10)"
            value={rank}
            onChange={(e) => setRank(e.target.value)}
            className="border rounded p-1 mr-2 w-24"
          />
        </div>
        <div className="mb-2">
          <input
            type="text"
            placeholder="Comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="border rounded p-1 w-1/2"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-700 hover:cursor-pointer text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
        >
          Submit Ranking
        </button>
      </form>
    </div>
  );
}