import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-brown-700 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between">
        <Link href="/" className="font-bold text-lg">Cafeterías App</Link>
        <div className="space-x-4">
          <Link href="/">Inicio</Link>
          <Link href="/cafeterias">Cafeterías</Link>
          <Link href="/about">Acerca de</Link>
        </div>
      </div>
    </nav>
  );
}
