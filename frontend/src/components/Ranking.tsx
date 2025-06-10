import { useState } from "react";

export type RankingProps = {
  applicantID: number;
  lecturerID: number;
};

export default function Ranking({ applicantID, lecturerID }: RankingProps) {
  //state to set rank
  const [rank, setRank] = useState("");
  //state to add Comment
  const [comment, setComment] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      applicationID: applicantID,
      lecturerID,
      rank: Number(rank),
      comment,
    };

    try {
      const response = await fetch("http://localhost:3001/api/ratings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to submit ranking");
      }

      window.dispatchEvent(new Event("rankingUpdated"));
      alert("Ranking submitted!");
    } catch (err) {
      alert("Error: " + (err as Error).message);
    }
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