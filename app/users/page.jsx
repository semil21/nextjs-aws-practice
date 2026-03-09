import Link from "next/link";
import Navbar from "../components/navbar";

async function getUsers() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/users`);
    return res.json();
}

export default async function Users() {
    const users = await getUsers();

    return (
        <div className="my-10 mx-40 ">
            <Navbar />
            <h1 className="text-4xl font-bold text-center">Users</h1>

            {users?.map(user => (
                <div key={user.id} className="my-6 ">
                    <Link href={`/users/${user?.id}`}>
                        <p className="text-xl font-medium">{user?.name} - {user?.email}</p>
                    </Link>
                </div>
            ))}
        </div>
    );
}