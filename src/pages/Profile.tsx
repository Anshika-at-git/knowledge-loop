import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Users, BookOpen, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";

export default function ProfilePage() {
  const { user, profile } = useAuth();
  const [uploadedCourses, setUploadedCourses] = useState<any[]>([]);
  const [savedCourses, setSavedCourses] = useState<any[]>([]);
  const [followerCount, setFollowerCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      const { data: uploads } = await supabase
        .from("courses")
        .select("id, title, category, thumbnail_url, tags, duration, created_at, user_id")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      const { data: bmarks } = await supabase
        .from("bookmarks")
        .select("courses(id, title, category, thumbnail_url, tags, duration, created_at, user_id, profiles!courses_user_id_fkey(first_name, last_name))")
        .eq("user_id", user.id);

      const { count } = await supabase.from("follows").select("id", { count: "exact", head: true }).eq("following_id", user.id);

      setUploadedCourses(uploads || []);
      setSavedCourses((bmarks || []).map(b => b.courses).filter(Boolean));
      setFollowerCount(count || 0);
      setLoading(false);
    };
    load();
  }, [user]);

  if (!user || !profile) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <p className="text-muted-foreground text-lg">Please log in to view your profile.</p>
            <Link to="/login"><Button variant="gradient">Log in</Button></Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const displayName = `${profile.first_name || ""} ${profile.last_name || ""}`.trim() || "User";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">
        <div className="gradient-primary h-40 relative" />
        <div className="container mx-auto px-4">
          <div className="relative -mt-16 mb-6 flex flex-col sm:flex-row items-start gap-6">
            <div className="h-32 w-32 rounded-2xl border-4 border-background bg-muted shadow-lg flex items-center justify-center text-4xl font-display font-bold text-muted-foreground">
              {(profile.first_name?.[0] || "U").toUpperCase()}
            </div>
            <div className="pt-4 sm:pt-16 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <h1 className="text-2xl font-display font-bold">{displayName}</h1>
                {profile.username && <Badge className="gradient-primary text-primary-foreground rounded-full w-fit">@{profile.username}</Badge>}
              </div>
              {profile.bio && <p className="text-muted-foreground mt-2 max-w-lg">{profile.bio}</p>}
              <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />Joined {new Date(profile.created_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
              </div>
              <div className="flex items-center gap-4 mt-3 text-sm">
                <span className="flex items-center gap-1 font-semibold"><Users className="h-4 w-4 text-muted-foreground" />{followerCount} followers</span>
                <span className="flex items-center gap-1 font-semibold"><BookOpen className="h-4 w-4 text-muted-foreground" />{uploadedCourses.length} uploads</span>
              </div>
            </div>
          </div>

          {profile.skills && profile.skills.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {profile.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="rounded-full">{skill}</Badge>
              ))}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
          ) : (
            <Tabs defaultValue="uploads" className="mb-12">
              <TabsList className="rounded-xl">
                <TabsTrigger value="uploads" className="rounded-lg">Uploads</TabsTrigger>
                <TabsTrigger value="saved" className="rounded-lg">Saved</TabsTrigger>
              </TabsList>
              <TabsContent value="uploads" className="mt-6">
                {uploadedCourses.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {uploadedCourses.map((course, i) => (
                      <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                        <CourseCard id={course.id} title={course.title} creator={displayName} creatorId={user.id} category={course.category} thumbnail={course.thumbnail_url || "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=340&fit=crop"} likes={0} views={0} duration={course.duration || undefined} tags={course.tags} />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground py-8 text-center">No uploads yet.</p>
                )}
              </TabsContent>
              <TabsContent value="saved" className="mt-6">
                {savedCourses.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {savedCourses.map((course: any, i: number) => (
                      <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                        <CourseCard id={course.id} title={course.title} creator={`${course.profiles?.first_name || ""} ${course.profiles?.last_name || ""}`.trim()} creatorId={course.user_id} category={course.category} thumbnail={course.thumbnail_url || "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=340&fit=crop"} likes={0} views={0} duration={course.duration || undefined} tags={course.tags} />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground py-8 text-center">No saved materials yet.</p>
                )}
              </TabsContent>
            </Tabs>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
