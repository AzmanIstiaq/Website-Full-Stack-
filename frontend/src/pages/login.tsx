import { useState } from "react";
import { useAuth } from "../context/Authentication";
import { useRouter } from "next/router";
import Head from "next/head";

// code snippets below modelled using week4/activity3 Lab resource 'login.tsx'

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const success = login(username, password);
    if (success) {
      router.push("/myprofile");
    } else {
      setError("Invalid username or password, please try again!");
    }
  };

  return (
    <>
      <Head>
        <title>Login | The School of Excellence</title>
        <meta name="description" content="Login to my profile" />
      </Head>

      <div className=" bg-gray-50 min-h-[calc(100vh-160px)] font-[Trebuchet_MS] ">
        <div className="pt-10 flex justify-center bg-gray-100 container mx-auto min-h-[calc(100vh-160px)] mb-20 shadow-lg">
          <h1 className="text-2xl font-bold mb-6 text-center absolute">Welcome</h1>
          <div className=" mt-15 bg-white p-8 shadow-md w-75 h-70">


            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Username
                </label>
                <input
                  type="text"
                  data-testid="inputUsername"
                  value={username}
                  onChange={(e) => { setUsername(e.target.value); setError("") }}
                  className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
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
                  onChange={(e) => { setPassword(e.target.value); setError("") }}
                  className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-teal-500 hover:bg-teal-700 hover:cursor-pointer text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
              >
                Login
              </button>
            </form>

            {error && (
              <div className="bg-red-100 border border-red-400 text-center text-red-700 px-4 py-3 rounded mt-10">
                {error}
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
}
