import { useState, useEffect } from "react";
import { useAuth } from "../context/Authentication";
import { useRouter } from "next/router";
import Head from "next/head";

type UserType = "Applicant" | "Lecturer" | null;

export default function LoginPage() {
  const [userType, setUserType] = useState<UserType>(null);
  const [animateForm, setAnimateForm] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const urlUserType = router.query.userType ?? null;
    setUserType(urlUserType as UserType);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const result = await login(username, password, userType!);
    if (result.success) {
      router.push("/myprofile");
    } else {
      setError(result.message || "Login failed"); // gets specific message from backend relating to error type
    }
  };

  const handleSelect = (type: UserType) => {
    setUserType(type);
    // https://stackoverflow.com/questions/69874496/tailwindcss-animations-on-conditionally-rendered-components-in-react 
    setTimeout(() => setAnimateForm(true), 10);
  };

  const handleBack = () => {
    setAnimateForm(false);
    setUserType(null);
    setUsername("");
    setPassword("");
    setError("");
  };

  return (
    <>
      <Head>
        <title>Login | The School of Excellence</title>
        <meta name="description" content="Login to your portal" />
      </Head>

      <div className="bg-gray-50 min-h-screen font-[Trebuchet_MS] py-20 px-4">


        {!userType && (
          <>
            <div className="max-w-xl mx-auto bg-white shadow-md p-10 rounded-md text-center relative overflow-hidden">
              <h1 className="text-2xl font-bold mb-10">Select your Login Portal</h1>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <button
                  onClick={() => handleSelect("Applicant")}
                  className="bg-teal-600 text-white text-lg font-bold py-6 px-8 rounded-xl hover:bg-teal-700 w-full transition hover:cursor-pointer"
                >
                  Applicant Account
                </button>
                <button
                  onClick={() => handleSelect("Lecturer")}
                  className="bg-indigo-600 text-white text-lg font-bold py-6 px-8 rounded-xl hover:bg-indigo-700 w-full transition hover:cursor-pointer"
                >
                  Lecturer Account
                </button>
              </div>
            </div>


          </>
        )}

        {userType && (

          <div
            className={`transition-transform duration-215 ease-in-out origin-center ${animateForm ? "scale-100" : "scale-94"}`}>
            {/* https://stackoverflow.com/questions/69874496/tailwindcss-animations-on-conditionally-rendered-components-in-react */}
            <div className="max-w-xl mx-auto bg-white shadow-md p-10 rounded-md text-center relative overflow-hidden">
              <h1 className="text-2xl font-bold mb-6">
                {userType === "Applicant" ? "Applicant" : "Lecturer"} Login
              </h1>

              <form onSubmit={handleSubmit} className="text-left">
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    data-testid="inputUsername"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setError("");
                    }}
                    className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-gray-700 text-sm font-bold mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    data-testid="inputPassword"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="bg-teal-500 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded w-full hover:cursor-pointer"
                >
                  Login
                </button>
              </form>

              {error && (
                <div className="bg-red-100 border border-red-400 text-center text-red-700 px-4 py-3 rounded mt-6">
                  {error}
                </div>
              )}

              <div className="mt-6 text-sm text-teal-600 hover:text-teal-800 underline text-center">
                <button onClick={handleBack} className="hover:cursor-pointer">
                  ↵ Back to select portal
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

    </>
  );
}