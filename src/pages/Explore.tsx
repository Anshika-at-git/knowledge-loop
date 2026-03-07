import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";

const categories = ["All", "Computer Science", "Mathematics", "Physics", "Chemistry", "Biology", "History", "Literature", "Design"];

const allCourses = [
  { title: "Organic Chemistry Crash Course", creator: "Priya Sharma", category: "Chemistry", thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=340&fit=crop", likes: 234, views: 1800, duration: "45 min", tags: ["Chemistry", "Organic"] },
  { title: "Data Structures in Python", creator: "Arjun Mehta", category: "Computer Science", thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910auj9?w=600&h=340&fit=crop", likes: 456, views: 3200, duration: "1h 20m", tags: ["Python", "DSA"] },
  { title: "Calculus Made Simple", creator: "Sarah Chen", category: "Mathematics", thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=340&fit=crop", likes: 189, views: 1500, duration: "30 min", tags: ["Math", "Calculus"] },
  { title: "Modern History Notes", creator: "Ravi Kumar", category: "History", thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=340&fit=crop", likes: 312, views: 2100, duration: "55 min", tags: ["History", "Modern"] },
  { title: "Machine Learning Basics", creator: "Emily Zhang", category: "Computer Science", thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=340&fit=crop", likes: 567, views: 4500, duration: "2h", tags: ["ML", "AI"] },
  { title: "Quantum Physics Simplified", creator: "David Lee", category: "Physics", thumbnail: "https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=600&h=340&fit=crop", likes: 298, views: 2300, duration: "1h", tags: ["Physics", "Quantum"] },
  { title: "UI/UX Design Principles", creator: "Aisha Khan", category: "Design", thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=340&fit=crop", likes: 421, views: 3800, duration: "1h 10m", tags: ["Design", "UI"] },
  { title: "Shakespeare & Literature", creator: "Tom Harris", category: "Literature", thumbnail: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=600&h=340&fit=crop", likes: 145, views: 1100, duration: "40 min", tags: ["Literature", "English"] },
];

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = allCourses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.creator.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || c.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold">Explore</h1>
            <p className="text-muted-foreground mt-1">Discover learning materials from fellow students</p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses, creators..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 rounded-xl"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground shrink-0" />
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              size="sm"
              className="rounded-full shrink-0"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((course, i) => (
            <motion.div
              key={course.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <CourseCard {...course} />
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg">No courses found matching your search.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
