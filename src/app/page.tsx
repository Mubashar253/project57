export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white px-6 text-center">
      <h1 className="text-5xl font-bold mb-6 drop-shadow-lg">Hello! I’m Mubashar Hassan</h1>
      <p className="text-lg mb-8 max-w-2xl drop-shadow-md">
        AI & Automation Expert | Building Intelligent Solutions & Modern Applications
      </p>
      <div className="flex gap-6">
        <a href="mailto:hassanmubashar101@gmail.com" className="px-6 py-3 bg-yellow-400 text-indigo-700 font-bold rounded-lg hover:scale-105 transition">Email</a>
        <a href="https://wa.me/03472750600" className="px-6 py-3 bg-white text-indigo-700 font-bold rounded-lg hover:scale-105 transition">WhatsApp</a>
      </div>
    </div>
  )
}
