import { Badge } from "@/components/ui/badge"
import { MapPin, Mail, ArrowUpRight, Database } from "lucide-react"
import './App.css'
import Beams from './components/Beams'
import SpotlightCard from "./components/SpotlightCard"

export default function Portfolio() {
  return (
    <div className="min-h-screen p-4 md:p-8" style={{ position: 'relative' }}>
      {/* Background Beams */}
      <div style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        zIndex: -1 
      }}>
        <Beams
          beamWidth={2}
          beamHeight={15}
          beamNumber={12}
          lightColor="#ffffff"
          speed={0.5}
          noiseIntensity={1.75}
          scale={0.5}
          rotation={25}
        />
      </div>

      {/* Content */}
      <div className="mx-auto max-w-4xl" style={{ position: 'relative', zIndex: 1 }}>
        <div className="card p-6 md:p-8 text-white">
          {/* Header Section */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Kenn Jarangue</h1>
            <p className="text-zinc-400 text-sm md:text-base font-medium mb-4 tracking-widest">SOFTWARE ENGINEER</p>

            <p className="text-zinc-300 text-sm md:text-base leading-relaxed mb-6 max-w-3xl tracking-tightest">
              I'm Kenn! A Mobile and Web Developer. I create secure and efficient apps to demonstrate my expertise.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-4 text-sm text-zinc-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Imus, Cavite, Philippines 4103</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>kenn.jarangue0531@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Education and Skills Section */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Education */}
            <div>
              <h2 className="underline underline-offset-8 text-xl font-semibold mb-4">Education</h2>
              <div className="space-y-2">
                <h3 className="text-white font-medium">BS in Computer Science</h3>
                <p className="text-zinc-400">Cavite State University</p>
                <p className="text-zinc-500 text-sm">2023 - 2027</p>
              </div>
            </div>

            {/* Skills */}
            <div>
              <h2 className="underline underline-offset-8 text-xl font-semibold mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-green-500" variant="secondary">MongoDb</Badge>
                <Badge className="bg-yellow-500" variant="secondary">Python</Badge>
                <Badge className="bg-blue-500" variant="secondary">JavaScript</Badge>
                <Badge className="bg-cyan-950 text-white" variant="secondary">PHP</Badge>
                <Badge className="bg-orange-500" variant="secondary">AWS</Badge>
                <Badge className="bg-indigo-500 text-white" variant="secondary">REACT</Badge>
                <Badge className="bg-red-500 text-white" variant="secondary">Arduino</Badge>
              </div>
            </div>
          </div>

          {/* Projects Section */}
          <div>
            <h2 className="underline underline-offset-8 text-xl font-semibold mb-6">Projects</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

              {/* Project Card 1 */}
              <a href="" target="_blank" rel="noopener noreferrer" className="block">
                <SpotlightCard className="projectCard custom-spotlight-card cursor-pointer transition-transform hover:scale-105" spotlightColor="rgba(0, 96, 156, 0.8)">
                    <div className="flex items-center justify-between mb-2">
                      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <ArrowUpRight className="w-4 h-4 text-white" />
                      </div>
                    </div>
                    <h3 className="text-white font-semibold">Vehicle Rentals</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed tracking-tightest">
                      Lorem ipsum orem ipsum dolor sit amet consectetur.
                    </p>
                </SpotlightCard>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}