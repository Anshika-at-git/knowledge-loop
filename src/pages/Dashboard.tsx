import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { BookOpen, Upload, Bookmark, TrendingUp, Clock, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

interface CourseWithProfile {
  id: string;
  title: string;
  category: string;
  thumbnail_url: string | null;
  tags: string[];
  duration: string | null;
  created_at: string;
  profiles: { first_name: string | null; last_name: string | null } | null;
  like_count: number;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [myCourses, setMyCourses] = useState<CourseWithProfile[]>([]);
  const [bookmarked, setBookmarked] = useState<CourseWithProfile[]>([]);
  const [stats, setStats] = useState({ watched: 0, uploaded: 0, bookmarked: 0, likes: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      // Fetch user's courses
      const { data: courses } = await supabase
        .from("courses")
        .select("id, title, category, thumbnail_url, tags, duration, created_at, profiles!courses_user_id_fkey(first_name, last_name)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      // Fetch bookmarked courses
      const { data: bmarks } = await supabase
        .from("bookmarks")
        .select("course_id, courses(id, title, category, thumbnail_url, tags, duration, created_at, profiles!courses_user_id_fkey(first_name, last_name))")
        .eq("user_id", user.id);

      // Count stats
      const { count: uploadCount } = await supabase.from("courses").select("id", { count: "exact", head: true }).eq("user_id", user.id);
      const { count: bookmarkCount } = await supabase.from("bookmarks").select("id", { count: "exact", head: true }).eq("user_id", user.id);
      const { count: likeCount } = await supabase.from("likes").select("id", { count: "exact", head: true })
        .in("course_id", (courses || []).map(c => c.id));

      setMyCourses((courses || []).map(c => ({ ...c, profiles: c.profiles as any, like_count: 0 })));
      setBookmarked((bmarks || []).map(b => ({ ...(b.courses as any), like_count: 0 })).filter(Boolean));
      setStats({ watched: 0, uploaded: uploadCount || 0, bookmarked: bookmarkCount || 0, likes: likeCount || 0 });
      setLoading(false);
    };
    load();
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <p className="text-muted-foreground text-lg">Please log in to view your dashboard.</p>
            <Link to="/login"><Button variant="gradient">Log in</Button></Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const statItems = [
    { label: "Courses Watched", value: String(stats.watched), icon: BookOpen, color: "bg-kl-blue/10 text-kl-blue" },
    { label: "Materials Uploaded", value: String(stats.uploaded), icon: Upload, color: "bg-kl-purple/10 text-kl-purple" },
    { label: "Bookmarked", value: String(stats.bookmarked), icon: Bookmark, color: "bg-kl-orange/10 text-kl-orange" },
    { label: "Total Likes Received", value: String(stats.likes), icon: TrendingUp, color: "bg-kl-green/10 text-kl-green" },
  ];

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
            <Button variant="gradient"><Upload className="h-4 w-4 mr-1" /> Upload</Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {statItems.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-card rounded-2xl p-5 border border-border">
              <div className={`h-10 w-10 rounded-xl ${stat.color} flex items-center justify-center mb-3`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-display font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
        ) : (
          <>
            <div className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <h2 className="text-xl font-display font-semibold">My Uploads</h2>
              </div>
              {myCourses.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myCourses.map((course) => (
                    <CourseCard
                      key={course.id}
                      title={course.title}
                      creator={`${course.profiles?.first_name || ""} ${course.profiles?.last_name || ""}`.trim() || "You"}
                      category={course.category}
                      thumbnail={course.thumbnail_url || "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=340&fit=crop"}
                      likes={course.like_count}
                      views={0}
                      duration={course.duration || undefined}
                      tags={course.tags}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">You haven't uploaded any materials yet.</p>
              )}
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <Bookmark className="h-5 w-5 text-muted-foreground" />
                <h2 className="text-xl font-display font-semibold">Saved Materials</h2>
              </div>
              {bookmarked.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {bookmarked.map((course) => (
                    <CourseCard
                      key={course.id}
                      title={course.title}
                      creator={`${course.profiles?.first_name || ""} ${course.profiles?.last_name || ""}`.trim()}
                      category={course.category}
                      thumbnail={course.thumbnail_url || "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=340&fit=crop"}
                      likes={course.like_count}
                      views={0}
                      duration={course.duration || undefined}
                      tags={course.tags}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No saved materials yet.</p>
              )}
            </div>
          </>
        )}
      </div>
      <Footer />
    </div>
  );
}
