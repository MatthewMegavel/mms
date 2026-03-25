import Link from "next/link";
import { PlayCircle, CheckCircle2, Award, Clock, Users } from "lucide-react";

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-background text-white">
      {/* Header */}
      <div className="bg-card border-b border-border py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-semibold tracking-wider mb-4">
            MASTERCLASS
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Master the <span className="text-primary">Yamaha PSR-SX</span> Series
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From basic registration setup to creating your own professional Indian worship styles from scratch.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Video Preview Section */}
          <div className="bg-card rounded-2xl border border-border p-6 shadow-2xl sticky top-24">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <PlayCircle className="w-6 h-6 text-primary" />
              Course Preview
            </h2>
            <div className="aspect-video bg-gray-900 rounded-xl relative overflow-hidden group border border-border">
              {/* This would be an actual video or iframe */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.4)] group-hover:scale-110 transition-transform">
                  <PlayCircle className="w-8 h-8 text-primary-foreground fill-current ml-1" />
                </button>
              </div>
              <img src="/placeholder-video.jpg" alt="Video thumbnail" className="w-full h-full object-cover opacity-50" />
            </div>
            
            <div className="mt-8 space-y-4">
              <div className="flex justify-between items-center text-gray-400 border-b border-border pb-4">
                <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> Duration</span>
                <span className="text-white font-medium">12 Hours (40 Videos)</span>
              </div>
              <div className="flex justify-between items-center text-gray-400 border-b border-border pb-4">
                <span className="flex items-center gap-2"><Users className="w-4 h-4" /> Enrolled</span>
                <span className="text-white font-medium">500+ Students</span>
              </div>
              <div className="flex justify-between items-center text-gray-400 border-b border-border pb-4">
                <span className="flex items-center gap-2"><Award className="w-4 h-4" /> Certificate</span>
                <span className="text-white font-medium">Included</span>
              </div>
              
              <div className="pt-4">
                <div className="flex justify-between items-end mb-4">
                  <span className="text-3xl font-bold text-white">₹2,999</span>
                  <span className="line-through text-gray-500">₹4,999</span>
                </div>
                <Link
                  href="/checkout/course_masterclass_1"
                  className="w-full block text-center bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(212,175,55,0.3)]"
                >
                  Enroll Now
                </Link>
              </div>
            </div>
          </div>

          {/* Curriculum Outline */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-6">What you'll learn</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Understanding the SX Series Interface",
                  "Mastering Registration Memory",
                  "Live Performance Techniques",
                  "Creating Indian Percussion Patterns",
                  "Mixing & EQ for Church Acoustics",
                  "Importing & Managing Expansion Packs",
                  "Vocal Harmony Setup",
                  "Connecting to External Audio/MIDI",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 bg-card/50 p-4 rounded-lg border border-border/50">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-gray-300 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-border">
              <h2 className="text-3xl font-bold mb-8">Course Curriculum</h2>
              <div className="space-y-4">
                {[
                  { title: "Module 1: The Basics & Setup", lessons: "5 Lessons", time: "1h 20m" },
                  { title: "Module 2: Registration Mastery", lessons: "8 Lessons", time: "2h 45m" },
                  { title: "Module 3: Style Creation (Indian Rhythms)", lessons: "12 Lessons", time: "4h 10m" },
                  { title: "Module 4: Sound Design & Editing", lessons: "7 Lessons", time: "2h 15m" },
                  { title: "Module 5: Live Worship Application", lessons: "8 Lessons", time: "1h 30m" },
                ].map((module, i) => (
                  <div key={i} className="bg-card border border-border rounded-xl p-6 hover:border-primary/30 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-white">{module.title}</h3>
                      <span className="bg-primary/10 text-primary text-xs font-bold px-2 py-1 rounded">
                        {module.lessons}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {module.time}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
