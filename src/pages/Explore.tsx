import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, SlidersHorizontal, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const categories = ["All", "Computer Science", "Mathematics", "Physics", "Chemistry", "Biology", "History", "Literature", "Design"];

interface CourseRow {
  id: string;
  title: string;
  description: string | null;
  category: string;
  thumbnail_url: string | null;
  tags: string[];
  duration: string | null;
  created_at: string;
  profiles: { first_name: string | null; last_name: string | null } | null;
}

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [courses, setCourses] = useState<CourseRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("courses")
        .select("id, title, description, category, thumbnail_url, tags, duration, created_at, profiles!courses_user_id_fkey(first_name, last_name)")
        .order("created_at", { ascending: false })
        .limit(50);
      setCourses((data || []) as unknown as CourseRow[]);
      setLoading(false);
    };
    load();
  }, []);

  const filtered = courses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === "All" || c.category.toLowerCase().replace(/\s/g, "-") === activeCategory.toLowerCase().replace(/\s/g, "-");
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
            <Input placeholder="Search courses..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 rounded-xl" />
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground shrink-0" />
          {categories.map((cat) => (
            <Button key={cat} variant={activeCategory === cat ? "default" : "outline"} size="sm" className="rounded-full shrink-0" onClick={() => setActiveCategory(cat)}>
              {cat}
            </Button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((course, i) => (
              <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <CourseCard
                  title={course.title}
                  creator={`${course.profiles?.first_name || ""} ${course.profiles?.last_name || ""}`.trim() || "Anonymous"}
                  category={course.category}
                  thumbnail={course.thumbnail_url || "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=340&fit=crop"}
                  likes={0}
                  views={0}
                  duration={course.duration || undefined}
                  tags={course.tags}
                />
              </motion.div>
            ))}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg">No courses found.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
