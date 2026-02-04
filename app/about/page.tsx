// src/app/about/page.tsx
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl w-full bg-white shadow-xl rounded-lg p-10">
        <h1 className="text-4xl font-extrabold mb-6 text-gray-900">
          My Professional Background
        </h1>
        
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Left Column: Skills */}
          <div className="md:col-span-1">
            <h2 className="text-2xl font-semibold mb-4 text-indigo-600">Skills</h2>
            <div className="flex flex-wrap gap-2">
              {['Python', 'Machine Learning', 'Next.js', 'Vibe Coding', 'Research', 'Documentation'].map(skill => (
                <span key={skill} className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          {/* Right Column: Bio & Experience */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold mb-4 text-indigo-600">Biography</h2>
            <p className="text-gray-600 mb-6">
              I specialize in bridging advanced academic research with practical, scalable software engineering. My background spans deep learning theory, full-stack development, and creating robust personal knowledge systems.
            </p>
            
            <h2 className="text-2xl font-semibold mb-4 text-indigo-600">Experience Timeline</h2>
            <ul className="space-y-4 text-gray-600">
              <li className="border-l-4 border-indigo-500 pl-4">
                <strong>Senior AI Engineer</strong> (2023 - Present): Leading development on Vibe Coding architecture.
              </li>
              <li className="border-l-4 border-indigo-500 pl-4">
                <strong>Academic Researcher</strong> (2020 - 2023): Published papers on distributed systems optimization.
              </li>
            </ul>
          </div>
        </div>
        
        <Button variant="outline">Download Full CV</Button>
      </div>
    </div>
  );
}
