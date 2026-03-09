import Navbar from "@/app/components/navbar";

async function getUser(id: any) {
  console.log("111 :");
  const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/users/${id?.id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch user");
  }

  return res.json();
}

export default async function Page({ params }: any) {
  const userID = await params;
  const user = await getUser(userID);

  return (
    <div className="my-10 mx-40">
      <Navbar />

      <h1 className="text-4xl font-bold text-center mb-10">User Details</h1>

      <div className="border p-6 rounded shadow">
        <p>
          <strong>Name:</strong> {user?.name}
        </p>
        <p>
          <strong>Email:</strong> {user?.email}
        </p>
        <p>
          <strong>Username:</strong> {user?.username}
        </p>
        <p>
          <strong>Phone:</strong> {user?.phone}
        </p>
        <p>
          <strong>Website:</strong> {user?.website}
        </p>
        <p>
          <strong>Company:</strong> {user?.company.name}
        </p>
      </div>
    </div>
  );
}
