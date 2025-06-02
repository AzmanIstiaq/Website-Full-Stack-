import NavBar from "../components/NavBar";
import Link from "next/link";

export default function Header() {


    return (
        <div className="bg-linear-to-b from-sky-600 to-sky-900  text-white p-6  shadow-md">
            <div className="container mx-auto flex justify-between items-center">
                <Link href="/" className="z-2 text-2xl font-bold font-[Georgia] text-sky-100 whitespace-nowrap" >
                    The School of Excellence
                </Link>
                <Link href="/" className="z-2 pt-9.5 pl-15 text-sm text-gray-400  font-[Georgia] absolute">
                    Computing & Information Technology
                </Link>
                <h1 className="z-1 pt-6 pl-80 text-xs text-sky-100 font-[Georgia] absolute">Powered by TeachTeam </h1>
                <NavBar />
            </div>
        </div>
    );
}
