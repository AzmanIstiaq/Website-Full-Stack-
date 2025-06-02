import Link from "next/link";

export default function Footer() {


  return (
    <div className=" bg-gray-950  text-white p-4 h-20 fixed inset-x-0 bottom-0">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="z-2 pl-23 pr-5 text-2xl font-bold font-[Georgia] text-sky-100  whitespace-nowrap" >
          The School of Excellence
        </Link>
        <Link href="/" className="z-2 pt-9.5 pl-38 text-sm text-gray-400  font-[Georgia] absolute">
        Computing & Information Technology
        </Link>
        <h1 className="z-1 pt-6 pl-105 text-xs text-sky-100 font-[Georgia] absolute">Powered by TeachTeam </h1>
        <div>
        <h1 className="pt-3  text-sky-100 font-[Tahoma ] text-sm whitespace-nowrap">Student work by Michael McKeown (s3755066) & Azman Istiaq Asfi (s4076788)</h1>

        </div>
      </div>
    </div>
  );
}
