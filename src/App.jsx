function Nav() {
  return (
    <nav className="flex gap-4 mt-4">
      <a href="#" className="px-5 py-2 rounded-xl shadow bg-blue-500 hover:bg-blue-800 transition duration-300 text-white font-sans font-bold">Page 1</a>
      <a href="#" className="px-5 py-2 rounded-xl shadow bg-gray-200 hover:bg-gray-500 transition duration-300 font-sans">Page 2</a>
      <a href="#" className="px-5 py-2 rounded-xl shadow bg-gray-200 hover:bg-gray-500 transition duration-300 font-sans">Page 3</a>
    </nav>
  )
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100 text-center">
      <h1 className="text-4xl font-bold">Welcome to React and Tailwind</h1>
      <p className="mt-2 text-black/60">Simple navigation UI with React and Tailwind CSS</p>
      <Nav />
    </div>
  )
}