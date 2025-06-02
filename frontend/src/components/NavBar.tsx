import Link from "next/link";
import { useAuth } from "../context/Authentication";

export default function NavBar() {
  const { user, logout } = useAuth();

  return (

    <div>

      {user ? (
        // code feature inspired from week4/activity3 Lab resource 'Navigation.tsx'
        <div className="flex items-center">

          <Link
            href="/myprofile"
            className="hover:bg-linear-to-b from-sky-900 to-sky-600  px-4 py-7 rounded border-r-sky-200 border-r-1 text-sky-50 font-[Tahoma] -mt-6 -mb-6"
          >
            My Profile
          </Link>
          <button
            onClick={logout}
            className=" hover:cursor-pointer hover:bg-linear-to-b from-sky-900 to-sky-600  px-4 py-7 rounded text-sky-50 font-[Tahoma] -mt-6 -mb-6"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="flex items-center ">
          <Link
            href="/signup"
            className="hover:bg-linear-to-b from-sky-900 to-sky-600  px-4 py-7 rounded border-r-sky-200 border-r-1 text-sky-50 font-[Tahoma] -mt-6 -mb-6"
          >
            Register
          </Link>
          <Link
            href="/login"
            className="hover:bg-linear-to-b from-sky-900 to-sky-600 px-4 py-7 rounded text-sky-50 font-[Tahoma] -mt-6 -mb-6"
          >
            Login
          </Link>
        </div>
      )}

    </div>

  );
}
