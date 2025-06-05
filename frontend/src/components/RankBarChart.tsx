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
import { ApplicantForm } from "@/types/applicantForm";
import { label } from "framer-motion/client";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type Props = {
    applicants: ApplicantForm[];
    // lecturerID: string;
};

export default function ApplicantRankingChart({ applicants }: Props) {
    const [averageRanks, setAverageRanks] = useState<number[]>([]);

    useEffect(() => {
        const calculateAverages = () => {
            const allKeys = Object.keys(localStorage);

            const averages = applicants.map((applicant) => {
                const matchingKeys = allKeys.filter((key) =>
                    key.startsWith(`ranking_${applicant.id}_`)
                );

                const ranks: number[] = matchingKeys.map((key) => {
                    const entry = localStorage.getItem(key);
                    try {
                        const parsed = JSON.parse(entry || "{}");
                        return typeof parsed.rank === "number" ? parsed.rank : 0;
                    } catch {
                        return 0;
                    }
                });

                if (ranks.length === 0) return 0;
                const sum = ranks.reduce((acc, val) => acc + val, 0);
                return sum / ranks.length;
            });

            setAverageRanks(averages);
        };
        calculateAverages();

        //custom event
        window.addEventListener("rankingUpdated", calculateAverages);
        return () => window.removeEventListener("rankingUpdated", calculateAverages);
    }, [applicants]);


    const chartData = {
        labels: applicants.map((a) => a.user),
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