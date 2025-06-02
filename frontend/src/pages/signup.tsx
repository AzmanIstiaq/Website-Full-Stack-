import Head from "next/head";


export default function signupPage() {



    return (
        <>
            <Head>
                <title>Register | The School of Excellence</title>
                <meta name="description" content="register an account" />
            </Head>

            <div className=" bg-gray-50 min-h-[calc(100vh-160px)] font-[Trebuchet_MS] ">
                <div className="pt-10 flex justify-center bg-gray-100 container mx-auto min-h-[calc(100vh-160px)] mb-20 shadow-lg">
                    <h1 className="text-2xl font-bold mb-6 text-center absolute">Welcome</h1>
                    <div className=" mt-15 bg-white p-8 shadow-md w-75 h-70">


                        <form >
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-bold mb-2">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    value=""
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

                                    value=""

                                    className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="bg-teal-500 hover:bg-teal-700 hover:cursor-pointer text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
                            >
                                Signup
                            </button>
                        </form>

                    </div>

                </div>

            </div>
        </>
    );
}
