import Image from "next/image";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>The School of Excellence | TeachTeam</title>
        <meta name="description" content="Welcome to The School of Excellence" />
      </Head>
      <div className=" bg-gray-800 min-h-[calc(100vh-160px)] text-[#718094] font-bold text-center font-[Trebuchet_MS]">
        <div className=" container mx-auto min-h-[calc(100vh-160px)] bg-gray-900 mb-20">
          <div className=" flex container  mx-auto h-max bg-gray-900 drop-shadow-lg justify-between  ">
            <div className=" container w-1/2 p-4  ">
              <div className=" container  h-full p-4  border-dashed border-4 border-[#222A38] ">

                <div className="flex justify-center">
                  <Image
                    src="/academic.png"
                    width={300}
                    height={300}
                    alt="student"

                  />
                </div>
                <h2 className="flex justify-center text-2xl text-[#A1ABB8]"> University Students  </h2>
                <p className="flex justify-center pt-5">Here at The School of Excellence we offer course options in Information Technology, Computer Science and Information Systems. We rank highly in graduate employment outcomes, offering a range of flexible study options; plan your study around your schedule. </p>
                <p className="flex justify-center pt-3">Second Semester July Enrolments Now Open, Apply Now!</p>
              </div>
            </div>
            <div className=" container w-1/2 p-4  ">
              <div className=" container  h-full p-4  border-dashed border-4 border-[#222A38] ">
                <div className="flex justify-center">
                  <Image
                    src="/career.png"
                    width={300}
                    height={300}
                    alt="student"

                  />
                </div>
                <h2 className="flex justify-center text-2xl text-[#A1ABB8]"> Employment Vacancy: Tutors Wanted!    </h2>
                <p className="flex justify-center pt-5">We are Hiring, if you have industry skills in Information Technology, Computer Science or Information Systems, and have an accredited teaching qualification, you may be suited to apply for a tutor or lab assistant position. </p>
                <p className="flex justify-center pt-3">To be considered for selection, simply register an account, and fill in an applicants form.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
