import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { applicantApi, lecturerApi } from "../services/api";

type UserType = "Applicant" | "Lecturer" | null;

export default function SignupPage() {
    const [userType, setUserType] = useState<UserType>(null);
    const [animateForm, setAnimateForm] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [registrationSuccess, setRegistrationSuccess] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        userName: "",
        password: ""
    });

    const handleUserTypeSelect = (type: UserType) => {
        setUserType(type);
        // https://stackoverflow.com/questions/69874496/tailwindcss-animations-on-conditionally-rendered-components-in-react
        setTimeout(() => setAnimateForm(true), 10);
    };

    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        // form validation
        if (formData.userName.trim().length < 2) {
            setError("Username must be at least 2 characters");
            return;
        }
        if (formData.firstName.trim().length < 2) {
            setError("First name must be at least 2 characters");
            return;
        }
        if (formData.lastName.trim().length < 2) {
            setError("Last name must be at least 2 characters");
            return;
        }

        const emailRegex = /^[a-zA-Z0-9]+@(?:[a-zA-Z0-9]+\.)+[A-Za-z]+$/; // https://stackoverflow.com/questions/41348459/regex-in-react-email-validation
        if (!emailRegex.test(formData.email)) { // tests user entered email against validation pattern
            setError("Invalid email format");
            return;
        }
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/; // https://stackoverflow.com/questions/43993008/regex-for-validate-password-in-reactjs
        if (!passwordRegex.test(formData.password)) { // tests user entered password against required regex pattern
            setError("Password must be at least 8 characters, include one uppercase, lowercase letter, and one number");
            return;
        }

        try {
            if (userType === "Applicant") {
                await applicantApi.createApplicant(formData);
            } else if (userType === "Lecturer") {
                await lecturerApi.createLecturer(formData);
            }
            setFormData({
                firstName: "",
                lastName: "",
                email: "",
                userName: "",
                password: "",
            });
            setRegistrationSuccess(true);
        } catch (err) {
            setError("Failed to create user: " + err);
        }
    };

    const handleBack = () => {
        setAnimateForm(false);
        setUserType(null);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <>
            <Head>
                <title>Register | The School of Excellence</title>
                <meta name="description" content="register an account" />
            </Head>

            <div className="bg-gray-50 min-h-screen font-[Trebuchet_MS] py-20 px-4">
                {!userType && !registrationSuccess && (
                    <div className="max-w-xl mx-auto bg-white shadow-md p-10 rounded-md text-center">
                        <h1 className="text-2xl font-bold mb-10">Register an Account</h1>
                        <div className="flex flex-col gap-6">
                            <button
                                onClick={() => handleUserTypeSelect("Applicant")}
                                className="hover:cursor-pointer bg-teal-600 text-white text-lg font-bold py-5 px-6 rounded hover:bg-teal-700 transition"
                            >
                                Register as an Applicant
                            </button>
                            <button
                                onClick={() => handleUserTypeSelect("Lecturer")}
                                className="hover:cursor-pointer bg-indigo-600 text-white text-lg font-bold py-5 px-6 rounded hover:bg-indigo-700 transition"
                            >
                                Register as a Lecturer
                            </button>
                        </div>
                    </div>
                )}

                {userType && !registrationSuccess && (
                    <div className={`transition-transform duration-215 ease-in-out origin-center ${animateForm ? "scale-100" : "scale-94"}`}>
                        {/* https://stackoverflow.com/questions/69874496/tailwindcss-animations-on-conditionally-rendered-components-in-react */}
                        <div className="max-w-xl mx-auto bg-white shadow-md p-10 rounded-md text-center">
                            <h1 className="text-2xl font-bold mb-6">
                                Register a{userType === "Applicant" ? "n Applicant" : " Lecturer"} Account
                            </h1>

                            <form onSubmit={handleCreateUser} className="text-left">
                                <div className="flex gap-4 mb-4">
                                    <div className="w-1/2">
                                        <label className="block text-gray-700 text-sm font-bold mb-2">
                                            First Name
                                        </label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
                                            required
                                        />
                                    </div>
                                    <div className="w-1/2">
                                        <label className="block text-gray-700 text-sm font-bold mb-2">
                                            Last Name
                                        </label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
                                        required
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">
                                        Username
                                    </label>
                                    <input
                                        type="text"
                                        name="userName"
                                        value={formData.userName}
                                        onChange={handleChange}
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
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="shadow appearance-none border border-gray-300 rounded w-full py-2 px-3 text-gray-700 focus:outline-none focus:shadow-outline"
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="hover:cursor-pointer bg-teal-500 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded w-full"
                                >
                                    Sign Up
                                </button>
                            </form>
                            {error && (
                                <div className="text-center ml-20 mr-20 mt-5 border border-red-600 text-red-600 px-4 py-3 rounded ">
                                    {error}
                                </div>
                            )}
                            <div className="mt-6 text-sm text-teal-600 hover:text-teal-800 cursor-pointer underline">
                                <button onClick={handleBack} className="hover:cursor-pointer">
                                    ↵ Back to select account type
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {registrationSuccess && userType && (
                    <div className="max-w-xl mx-auto bg-white shadow-md p-10 rounded-md text-center">
                        <h1 className="text-2xl font-bold mb-6">
                            You have successfully registered a{userType === "Applicant" ? "n Applicant" : " Lecturer"} account!
                        </h1>
                        <Link
                            href={{ pathname: "/login", query: { userType } }}
                            className="text-teal-600 font-bold hover:text-teal-800"
                        >
                            Click here to log in →
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}