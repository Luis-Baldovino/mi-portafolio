import About from "./components/main/About"
import Navbar from "./components/navbar/Navbar"

export default function App() {
  return (
    <div className="relative min-h-dvh flex flex-col">
      <Navbar />
      
      <main className="flex-1 flex flex-col">
        <About />
      </main>
    </div>
  )
}
