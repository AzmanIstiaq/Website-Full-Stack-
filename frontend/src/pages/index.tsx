import Image from "next/image";
import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>The School of Excellence | TeachTeam</title>
        <meta name="description" content="Welcome to The School of Excellence" />
      </Head>
      <div className=" bg-gray-800 min-h-[calc(100vh-160px)] text-[#B0BAC7]  text-center font-[Trebuchet_MS]">
        <div className=" container mx-auto min-h-[calc(100vh-160px)] bg-gray-900 mb-20">
          <div className=" flex container  mx-auto h-max bg-gray-900 drop-shadow-lg justify-between  ">
            <div className=" container w-1/2 p-4  ">
              <div className=" container  h-full p-4   ">

                <div className="flex justify-center">
                  <Image
                    src="/tutorfeature.webp"
                    width={1500}
                    height={1000}
                    alt="student"

                  />
                </div>

                <p className="mt-4 flex justify-center pt-3">Feature created using Canva.com with free stock image</p>
              </div>
            </div>
            <div className=" container w-1/2 p-4  ">
              <div className=" container  h-full p-4  bg-[url(/aboriginal-art.webp)] ">
                <div className="flex justify-center">
                  <Image
                    src="/teacher.webp"
                    width={300}
                    height={300}
                    alt="student"

                  />
                </div>
                <p className="mt-1 flex justify-center text-xs pt-2 inline bg-gray-900 px-2 rounded-sm">Image and Aboriginal Art created using Canva.com with free stock images  </p>
                <h2 className="mt-1 pb-2 flex justify-center text-3xl font-bold "> Employment Vacancy </h2>
                <h2 className=" flex justify-center text-2xl font-bold "> Tutors & Lab Assistants Wanted! </h2>
                <p className="flex justify-center font-bold pt-4">We are Hiring, if you have industry skills in Information Technology, Computer Science or Information Systems, and have an accredited teaching qualification, you may be suited to apply for a tutor or lab assistant position. </p>
                <p className="flex justify-center font-bold pt-3">To be considered for selection, simply register an account, and fill in an applicants form.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
