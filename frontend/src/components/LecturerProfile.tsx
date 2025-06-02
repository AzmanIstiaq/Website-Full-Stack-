import { useAuth } from "../context/Authentication";

export default function LecturerProfile() {
    const { user } = useAuth();

    if (!user) return null;

    return (
        <div className="flex-col justify-center items-center">
            <img src="/user.png" width={200} height={200} alt="userprofile" />
            <h1 className="font-bold underline mt-3">My Profile</h1>
            <h1 className="mt-3"><b>Username:</b> {user.username}</h1>
            <h1 className="mt-2"><b>Position:</b> {user.role}</h1>
        </div>
    );
}
