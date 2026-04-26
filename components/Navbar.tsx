import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-white dark:bg-slate-950 border-b border-gray-200 dark:border-gray-800">
      <div className="text-xl font-bold">
        <Link href="/">Ahmed Elahi</Link>
      </div>
      <div className="space-x-6 font-medium">
        <Link href="#projects" className="hover:text-blue-500 transition-colors">Projects</Link>
        <Link href="#skills" className="hover:text-blue-500 transition-colors">Skills</Link>
        <Link href="#contact" className="hover:text-blue-500 transition-colors">Contact</Link>
      </div>
    </nav>
  );
}
