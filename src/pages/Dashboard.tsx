import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { BookOpen, Upload, Bookmark, TrendingUp, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const recentCourses = [
  { title: "Data Structures in Python", creator: "Arjun Mehta", category: "Computer Science", thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910auj9?w=600&h=340&fit=crop", likes: 456, views: 3200, duration: "1h 20m", tags: ["Python", "DSA"] },
  { title: "Calculus Made Simple", creator: "Sarah Chen", category: "Mathematics", thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=340&fit=crop", likes: 189, views: 1500, duration: "30 min", tags: ["Math", "Calculus"] },
];

const savedCourses = [
  { title: "UI/UX Design Principles", creator: "Aisha Khan", category: "Design", thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=340&fit=crop", likes: 421, views: 3800, duration: "1h 10m", tags: ["Design", "UI"] },
];

const stats = [
  { label: "Courses Watched", value: "24", icon: BookOpen, color: "bg-kl-blue/10 text-kl-blue" },
  { label: "Materials Uploaded", value: "8", icon: Upload, color: "bg-kl-purple/10 text-kl-purple" },
  { label: "Bookmarked", value: "15", icon: Bookmark, color: "bg-kl-orange/10 text-kl-orange" },
  { label: "Total Likes Received", value: "142", icon: TrendingUp, color: "bg-kl-green/10 text-kl-green" },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Welcome back! Here's your learning overview.</p>
          </div>
          <Link to="/upload">
            <Button variant="gradient">
              <Upload className="h-4 w-4 mr-1" /> Upload
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-5 border border-border"
            >
              <div className={`h-10 w-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-display font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Recently Watched */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-xl font-display font-semibold">Recently Watched</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentCourses.map((course) => (
              <CourseCard key={course.title} {...course} />
            ))}
          </div>
        </div>

        {/* Saved */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Bookmark className="h-5 w-5 text-muted-foreground" />
            <h2 className="text-xl font-display font-semibold">Saved Materials</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedCourses.map((course) => (
              <CourseCard key={course.title} {...course} />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
