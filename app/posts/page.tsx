import Navbar from "../components/navbar";
async function getPosts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_URL}/posts`);
  return res.json();
}

export default async function Posts() {
  const posts = await getPosts();

  return (
    <div className="my-10 mx-40">
      <Navbar />
      <h1 className="text-4xl font-bold text-center">Posts</h1>

      {posts?.slice(0, 10)?.map((post: any) => (
        <div key={post?.id} className="my-6">
          <h3 className="text-2xl font-medium">{post?.title}</h3>
          <p className="my-2">{post?.body}</p>
        </div>
      ))}
    </div>
  );
}
