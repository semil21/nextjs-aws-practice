import Image from "next/image";
import Navbar from "./components/navbar";

export default function Home() {
  return (
    <div>
      <Navbar />
      <h1>Next.js AWS Practice Project</h1>
      <p>This project uses JSONPlaceholder API.</p>
    </div>
  );
}
