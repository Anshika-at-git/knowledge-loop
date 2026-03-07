import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Link as LinkIcon, Calendar, Users, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

const uploadedCourses = [
  { title: "Organic Chemistry Crash Course", creator: "Priya Sharma", category: "Chemistry", thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=340&fit=crop", likes: 234, views: 1800, duration: "45 min", tags: ["Chemistry", "Organic"] },
  { title: "Quantum Physics Simplified", creator: "Priya Sharma", category: "Physics", thumbnail: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=600&h=340&fit=crop", likes: 298, views: 2300, duration: "1h", tags: ["Physics", "Quantum"] },
];

const savedCourses = [
  { title: "Machine Learning Basics", creator: "Emily Zhang", category: "Computer Science", thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=340&fit=crop", likes: 567, views: 4500, duration: "2h", tags: ["ML", "AI"] },
];

const skills = ["Chemistry", "Physics", "Organic Chemistry", "Quantum Mechanics", "Teaching"];

export default function ProfilePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        {/* Header */}
        <div className="gradient-primary h-40 relative" />
        <div className="container mx-auto px-4">
          <div className="relative -mt-16 mb-6 flex flex-col sm:flex-row items-start gap-6">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face"
              alt="Profile"
              className="h-32 w-32 rounded-2xl border-4 border-background object-cover shadow-lg"
            />
            <div className="pt-4 sm:pt-16 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <h1 className="text-2xl font-display font-bold">Priya Sharma</h1>
                <Badge className="gradient-primary text-primary-foreground rounded-full w-fit">@priyasharma</Badge>
              </div>
              <p className="text-muted-foreground mt-2 max-w-lg">
                Chemistry enthusiast & aspiring researcher. I love breaking down complex topics into simple explanations. Let's learn together! 🧪
              </p>
              <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />Mumbai, India</span>
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />Joined Jan 2025</span>
              </div>
              <div className="flex items-center gap-4 mt-3 text-sm">
                <span className="flex items-center gap-1 font-semibold"><Users className="h-4 w-4 text-muted-foreground" />1.2k followers</span>
                <span className="flex items-center gap-1 font-semibold"><BookOpen className="h-4 w-4 text-muted-foreground" />2 uploads</span>
              </div>
            </div>
            <Button variant="gradient-outline" className="sm:mt-16">Follow</Button>
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="rounded-full">{skill}</Badge>
            ))}
          </div>

          {/* Tabs */}
          <Tabs defaultValue="uploads" className="mb-12">
            <TabsList className="rounded-xl">
              <TabsTrigger value="uploads" className="rounded-lg">Uploads</TabsTrigger>
              <TabsTrigger value="saved" className="rounded-lg">Saved</TabsTrigger>
            </TabsList>
            <TabsContent value="uploads" className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {uploadedCourses.map((course, i) => (
                  <motion.div key={course.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <CourseCard {...course} />
                  </motion.div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="saved" className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedCourses.map((course, i) => (
                  <motion.div key={course.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <CourseCard {...course} />
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      <Footer />
    </div>
  );
}
