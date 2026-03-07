import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Bookmark, Calendar, User, Loader2, FileText, Video, File, Download, MessageSquare, Send } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Textarea } from "@/components/ui/textarea";

export default function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const { user } = useAuth();
  const [course, setCourse] = useState<any>(null);
  const [creator, setCreator] = useState<any>(null);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!courseId) return;
    const load = async () => {
      const { data: courseData } = await supabase
        .from("courses")
        .select("*, profiles!courses_user_id_fkey(first_name, last_name, user_id, avatar_url)")
        .eq("id", courseId)
        .single();

      if (courseData) {
        setCourse(courseData);
        setCreator(courseData.profiles);
      }

      const [{ count: lc }, { data: commentsData }] = await Promise.all([
        supabase.from("likes").select("id", { count: "exact", head: true }).eq("course_id", courseId),
        supabase.from("comments").select("*, profiles!comments_user_id_fkey(first_name, last_name)").eq("course_id", courseId).order("created_at", { ascending: false }),
      ]);

      setLikeCount(lc || 0);
      setComments(commentsData || []);

      if (user) {
        const [{ data: likeData }, { data: bmData }] = await Promise.all([
          supabase.from("likes").select("id").eq("course_id", courseId).eq("user_id", user.id).maybeSingle(),
          supabase.from("bookmarks").select("id").eq("course_id", courseId).eq("user_id", user.id).maybeSingle(),
        ]);
        setLiked(!!likeData);
        setBookmarked(!!bmData);
      }
      setLoading(false);
    };
    load();
  }, [courseId, user]);

  const toggleLike = async () => {
    if (!user || !courseId) { toast.error("Please log in"); return; }
    if (liked) {
      await supabase.from("likes").delete().eq("course_id", courseId).eq("user_id", user.id);
      setLiked(false);
      setLikeCount((c) => c - 1);
    } else {
      await supabase.from("likes").insert({ course_id: courseId, user_id: user.id });
      setLiked(true);
      setLikeCount((c) => c + 1);
    }
  };

  const toggleBookmark = async () => {
    if (!user || !courseId) { toast.error("Please log in"); return; }
    if (bookmarked) {
      await supabase.from("bookmarks").delete().eq("course_id", courseId).eq("user_id", user.id);
      setBookmarked(false);
      toast.success("Removed from saved");
    } else {
      await supabase.from("bookmarks").insert({ course_id: courseId, user_id: user.id });
      setBookmarked(true);
      toast.success("Saved!");
    }
  };

  const postComment = async () => {
    if (!user || !courseId || !newComment.trim()) return;
    const { data, error } = await supabase.from("comments").insert({ course_id: courseId, user_id: user.id, content: newComment.trim() }).select("*, profiles!comments_user_id_fkey(first_name, last_name)").single();
    if (error) { toast.error("Failed to post comment"); return; }
    setComments((prev) => [data, ...prev]);
    setNewComment("");
  };

  const getFileIcon = (url: string) => {
    if (url.match(/\.(mp4|webm|mov)/i)) return <Video className="h-5 w-5 text-primary" />;
    if (url.match(/\.pdf/i)) return <FileText className="h-5 w-5 text-destructive" />;
    return <File className="h-5 w-5 text-muted-foreground" />;
  };

  const getFileName = (url: string) => {
    const parts = url.split("/");
    const full = decodeURIComponent(parts[parts.length - 1]);
    // Remove timestamp prefix
    return full.replace(/^\d+-/, "");
  };

  const isVideo = (url: string) => url.match(/\.(mp4|webm|mov)/i);
  const isPdf = (url: string) => url.match(/\.pdf/i);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
        <Footer />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center"><p className="text-muted-foreground text-lg">Course not found.</p></div>
        <Footer />
      </div>
    );
  }

  const creatorName = creator ? `${creator.first_name || ""} ${creator.last_name || ""}`.trim() : "Anonymous";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8 flex-1 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="mb-6">
            <Badge variant="secondary" className="rounded-full mb-3">{course.category}</Badge>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-3">{course.title}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <Link to={`/user/${course.user_id}`} className="flex items-center gap-2 hover:text-primary transition-colors">
                <User className="h-4 w-4" />{creatorName}
              </Link>
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{new Date(course.created_at).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Tags */}
          {course.tags && course.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {course.tags.map((tag: string) => (
                <span key={tag} className="text-xs bg-muted text-muted-foreground px-3 py-1 rounded-full">{tag}</span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-3 mb-8">
            <Button variant={liked ? "default" : "outline"} size="sm" onClick={toggleLike}>
              <Heart className={`h-4 w-4 mr-1 ${liked ? "fill-current" : ""}`} />{likeCount}
            </Button>
            <Button variant={bookmarked ? "default" : "outline"} size="sm" onClick={toggleBookmark}>
              <Bookmark className={`h-4 w-4 mr-1 ${bookmarked ? "fill-current" : ""}`} />{bookmarked ? "Saved" : "Save"}
            </Button>
          </div>

          {/* Description */}
          {course.description && (
            <div className="mb-8">
              <h2 className="text-lg font-display font-semibold mb-2">Description</h2>
              <p className="text-muted-foreground whitespace-pre-wrap">{course.description}</p>
            </div>
          )}

          {/* Files / Content viewer */}
          {course.file_urls && course.file_urls.length > 0 && (
            <div className="mb-8">
              <h2 className="text-lg font-display font-semibold mb-4">Materials</h2>

              {/* Inline viewer for first video or PDF */}
              {course.file_urls.map((url: string, i: number) => {
                if (isVideo(url)) {
                  return (
                    <div key={i} className="mb-4 rounded-2xl overflow-hidden bg-foreground/5">
                      <video controls className="w-full max-h-[500px]" src={url}>
                        Your browser does not support video playback.
                      </video>
                    </div>
                  );
                }
                if (isPdf(url)) {
                  return (
                    <div key={i} className="mb-4 rounded-2xl overflow-hidden border border-border">
                      <iframe src={url} className="w-full h-[600px]" title={`PDF ${i + 1}`} />
                    </div>
                  );
                }
                return null;
              })}

              {/* File list with download */}
              <div className="space-y-2">
                {course.file_urls.map((url: string, i: number) => (
                  <div key={i} className="flex items-center gap-3 bg-muted rounded-xl p-3">
                    {getFileIcon(url)}
                    <span className="flex-1 text-sm font-medium truncate">{getFileName(url)}</span>
                    <a href={url} target="_blank" rel="noopener noreferrer" download>
                      <Button variant="ghost" size="sm"><Download className="h-4 w-4" /></Button>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Comments */}
          <div>
            <h2 className="text-lg font-display font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="h-5 w-5" /> Comments ({comments.length})
            </h2>
            {user && (
              <div className="flex gap-3 mb-6">
                <Textarea placeholder="Add a comment..." value={newComment} onChange={(e) => setNewComment(e.target.value)} className="rounded-xl flex-1" rows={2} />
                <Button variant="gradient" size="icon" className="self-end" onClick={postComment} disabled={!newComment.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            )}
            <div className="space-y-4">
              {comments.map((c) => (
                <div key={c.id} className="bg-muted rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm font-semibold">{`${c.profiles?.first_name || ""} ${c.profiles?.last_name || ""}`.trim() || "User"}</span>
                    <span className="text-xs text-muted-foreground">{new Date(c.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm">{c.content}</p>
                </div>
              ))}
              {comments.length === 0 && <p className="text-muted-foreground text-center py-4">No comments yet.</p>}
            </div>
          </div>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
