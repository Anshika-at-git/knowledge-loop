import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Loader2, User, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const tab = searchParams.get("tab") || "all";
  const [search, setSearch] = useState(query);
  const [courses, setCourses] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    const fetchResults = async () => {
      const [coursesRes, usersRes] = await Promise.all([
        supabase
          .from("courses")
          .select("id, title, description, category, thumbnail_url, tags, duration, created_at, user_id")
          .ilike("title", `%${query}%`)
          .order("created_at", { ascending: false })
          .limit(20),
        supabase
          .from("profiles")
          .select("user_id, first_name, last_name, username, avatar_url, bio")
          .or(`first_name.ilike.%${query}%,last_name.ilike.%${query}%,username.ilike.%${query}%`)
          .limit(20),
      ]);
      setCourses(coursesRes.data || []);
      setUsers(usersRes.data || []);
      setLoading(false);
    };
    fetchResults();
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      setSearchParams({ q: search.trim(), tab });
    }
  };

  const setTab = (t: string) => {
    setSearchParams({ q: query, tab: t });
  };

  const tabs = [
    { id: "all", label: "All", icon: Search },
    { id: "courses", label: "Courses", icon: BookOpen },
    { id: "users", label: "Users", icon: User },
  ];

  const showCourses = tab === "all" || tab === "courses";
  const showUsers = tab === "all" || tab === "users";

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="container mx-auto px-4 py-8 flex-1">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-6">Search</h1>

        <form onSubmit={handleSearch} className="relative w-full max-w-2xl mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search courses, users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 h-12 rounded-xl text-base"
          />
        </form>

        <div className="flex items-center gap-2 mb-8">
          {tabs.map((t) => (
            <Button
              key={t.id}
              variant={tab === t.id ? "default" : "outline"}
              size="sm"
              className="rounded-full"
              onClick={() => setTab(t.id)}
            >
              <t.icon className="h-4 w-4 mr-1" />
              {t.label}
            </Button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : !query ? (
          <div className="text-center py-20 text-muted-foreground">
            <Search className="h-12 w-12 mx-auto mb-4 opacity-40" />
            <p className="text-lg">Search for courses or users</p>
          </div>
        ) : (
          <div className="space-y-10">
            {showUsers && users.length > 0 && (
              <section>
                <h2 className="text-xl font-display font-semibold mb-4">Users</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {users.map((user, i) => (
                    <motion.div key={user.user_id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                      <Link to={`/user/${user.user_id}`} className="flex items-center gap-4 p-4 rounded-2xl border border-border bg-card hover:shadow-lg transition-shadow">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={user.avatar_url || undefined} />
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {(user.first_name?.[0] || "").toUpperCase()}{(user.last_name?.[0] || "").toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="font-semibold truncate">
                            {`${user.first_name || ""} ${user.last_name || ""}`.trim() || "Anonymous"}
                          </p>
                          {user.username && <p className="text-sm text-muted-foreground">@{user.username}</p>}
                          {user.bio && <p className="text-sm text-muted-foreground line-clamp-1">{user.bio}</p>}
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </section>
            )}

            {showCourses && courses.length > 0 && (
              <section>
                <h2 className="text-xl font-display font-semibold mb-4">Courses</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {courses.map((course, i) => (
                    <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                      <CourseCard
                        id={course.id}
                        title={course.title}
                        creator=""
                        creatorId={course.user_id}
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
              </section>
            )}

            {((showCourses && courses.length === 0) && (showUsers && users.length === 0)) && (
              <div className="text-center py-20 text-muted-foreground">
                <p className="text-lg">No results found for "{query}"</p>
              </div>
            )}
            {tab === "courses" && courses.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">
                <p className="text-lg">No courses found for "{query}"</p>
              </div>
            )}
            {tab === "users" && users.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">
                <p className="text-lg">No users found for "{query}"</p>
              </div>
            )}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
