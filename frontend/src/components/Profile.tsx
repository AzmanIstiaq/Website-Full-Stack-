import { useAuth } from "../context/Authentication";

export default function Profile() {
    const { user } = useAuth();

    if (!user) return null;

    return (
        <div className="flex-col justify-center items-center">
            <img src="/user.png" width={300} height={300} alt="userprofile" />
            <h1 className="font-bold underline mt-3 ">My Profile</h1>
            <h1 className="mt-3"><b>Full Name:</b> {user.firstName} {user.lastName}</h1>
            <h1 className="mt-3"><b>Username:</b> {user.userName}</h1>
            <h1 className="mt-2"><b>Position:</b> {user.userType}</h1>
            <h1 className="mt-2"><b>Email:</b> {user.email}</h1>
        </div>
    );
}
