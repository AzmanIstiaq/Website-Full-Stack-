import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import {Application} from "../types/types";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type Props = {
    applicants: Application[];
    // lecturerID: string;
};


export default function ApplicantRankingChart({ applicants }: Props) {
    const [averageRanks, setAverageRanks] = useState<number[]>([]);

    useEffect(() => {
    const fetchAverages = async () => {
      try {
        const response = await fetch("http://localhost:3001/api/ratings/averages");
        const data: { applicationID: number; avgRank: string }[] = await response.json();

        const rankMap = new Map<number, number>();
        data.forEach(entry => {
          rankMap.set(entry.applicationID, parseFloat(entry.avgRank));
        });

        const orderedRanks = applicants.map(app =>
          rankMap.has(app.applicationID) ? rankMap.get(app.applicationID)! : 0
        );

        setAverageRanks(orderedRanks);
      } catch (err) {
        console.error("Failed to fetch average rankings:", err);
      }
    };
    fetchAverages();
    window.addEventListener("rankingUpdated", fetchAverages);
    return () => window.removeEventListener("rankingUpdated", fetchAverages);
  }, [applicants]);


    const chartData = {
        labels: applicants.map((a) => a.applicant.firstName),
        datasets: [
            {
                label: "Points",
                data: averageRanks,
                backgroundColor: "rgba(59,130,246,0.7)",
            },
        ],
    };

    const options = {
        indexAxis: "y" as const,
        scales: {
            x: {
                min: 0,
                max: 10,
            },
        },
        plugins: {
            title: {
                display: true,
                text: "Applicant Rankings(10 for most choosen and 0 for None)",
            },
        },
        responsive: true,
    };

    return <Bar data={chartData} options={options} />;
}