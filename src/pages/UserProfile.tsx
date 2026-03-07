import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, BookOpen, Loader2, UserPlus, UserMinus } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export default function UserProfilePage() {
  const { userId } = useParams<{ userId: string }>();
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [courses, setCourses] = useState<any[]>([]);
  const [followerCount, setFollowerCount] = useState(0);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [followLoading, setFollowLoading] = useState(false);

  useEffect(() => {
    if (!userId) return;
    const load = async () => {
      const [{ data: prof }, { data: coursesData }, { count }] = await Promise.all([
        supabase.from("profiles").select("*").eq("user_id", userId).single(),
        supabase.from("courses").select("id, title, category, thumbnail_url, tags, duration, created_at, user_id").eq("user_id", userId).order("created_at", { ascending: false }),
        supabase.from("follows").select("id", { count: "exact", head: true }).eq("following_id", userId),
      ]);

      setProfile(prof);
      setCourses(coursesData || []);
      setFollowerCount(count || 0);

      if (user && user.id !== userId) {
        const { data: followData } = await supabase
          .from("follows")
          .select("id")
          .eq("follower_id", user.id)
          .eq("following_id", userId)
          .maybeSingle();
        setIsFollowing(!!followData);
      }
      setLoading(false);
    };
    load();
  }, [userId, user]);

  const toggleFollow = async () => {
    if (!user || !userId) return;
    setFollowLoading(true);
    try {
      if (isFollowing) {
        await supabase.from("follows").delete().eq("follower_id", user.id).eq("following_id", userId);
        setIsFollowing(false);
        setFollowerCount((c) => c - 1);
        toast.success("Unfollowed");
      } else {
        await supabase.from("follows").insert({ follower_id: user.id, following_id: userId });
        setIsFollowing(true);
        setFollowerCount((c) => c + 1);
        toast.success("Following!");
      }
    } catch {
      toast.error("Action failed");
    }
    setFollowLoading(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
        <Footer />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center"><p className="text-muted-foreground text-lg">User not found.</p></div>
        <Footer />
      </div>
    );
  }

  const displayName = `${profile.first_name || ""} ${profile.last_name || ""}`.trim() || "User";
  const isOwnProfile = user?.id === userId;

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
                {!isOwnProfile && user && (
                  <Button variant={isFollowing ? "outline" : "gradient"} size="sm" onClick={toggleFollow} disabled={followLoading}>
                    {isFollowing ? <><UserMinus className="h-4 w-4 mr-1" />Unfollow</> : <><UserPlus className="h-4 w-4 mr-1" />Follow</>}
                  </Button>
                )}
              </div>
              {profile.bio && <p className="text-muted-foreground mt-2 max-w-lg">{profile.bio}</p>}
              <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />Joined {new Date(profile.created_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
              </div>
              <div className="flex items-center gap-4 mt-3 text-sm">
                <span className="flex items-center gap-1 font-semibold"><Users className="h-4 w-4 text-muted-foreground" />{followerCount} followers</span>
                <span className="flex items-center gap-1 font-semibold"><BookOpen className="h-4 w-4 text-muted-foreground" />{courses.length} uploads</span>
              </div>
            </div>
          </div>

          {profile.skills && profile.skills.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {profile.skills.map((skill: string) => (
                <Badge key={skill} variant="secondary" className="rounded-full">{skill}</Badge>
              ))}
            </div>
          )}

          <div className="mb-12">
            <h2 className="text-xl font-display font-semibold mb-4">Uploads</h2>
            {courses.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course, i) => (
                  <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <CourseCard id={course.id} title={course.title} creator={displayName} creatorId={userId} category={course.category} thumbnail={course.thumbnail_url || "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=340&fit=crop"} likes={0} views={0} duration={course.duration || undefined} tags={course.tags} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground py-8 text-center">No uploads yet.</p>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
