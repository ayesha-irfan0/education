import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="bg-brand text-white px-6 py-4 flex justify-between">
      <h1 className="font-bold text-xl">EduLearn</h1>
      <Navbar />
    </header>
  );
}
