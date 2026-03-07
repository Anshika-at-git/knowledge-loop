import { Heart, Bookmark, Eye, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface CourseCardProps {
  id?: string;
  title: string;
  creator: string;
  creatorId?: string;
  category: string;
  thumbnail: string;
  likes: number;
  views: number;
  duration?: string;
  tags?: string[];
}

export function CourseCard({ id, title, creator, creatorId, category, thumbnail, likes, views, duration, tags }: CourseCardProps) {
  const card = (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="group rounded-2xl bg-card border border-border overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative aspect-video overflow-hidden">
        <img src={thumbnail} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        {duration && (
          <span className="absolute bottom-2 right-2 bg-foreground/80 text-primary-foreground text-xs px-2 py-1 rounded-lg flex items-center gap-1">
            <Clock className="h-3 w-3" />{duration}
          </span>
        )}
        <button className="absolute top-2 right-2 p-2 rounded-full bg-card/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all hover:bg-card">
          <Bookmark className="h-4 w-4" />
        </button>
      </div>

      <div className="p-4 space-y-3">
        <Badge variant="secondary" className="text-xs rounded-full">{category}</Badge>
        <h3 className="font-display font-semibold text-lg leading-tight line-clamp-2">{title}</h3>
        {creatorId ? (
          <Link to={`/user/${creatorId}`} className="text-sm text-muted-foreground hover:text-primary transition-colors" onClick={(e) => e.stopPropagation()}>
            by {creator}
          </Link>
        ) : (
          <p className="text-sm text-muted-foreground">by {creator}</p>
        )}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">{tag}</span>
            ))}
          </div>
        )}
        <div className="flex items-center justify-between pt-2 border-t border-border text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><Heart className="h-4 w-4" />{likes}</span>
          <span className="flex items-center gap-1"><Eye className="h-4 w-4" />{views}</span>
        </div>
      </div>
    </motion.div>
  );

  if (id) {
    return <Link to={`/course/${id}`}>{card}</Link>;
  }
  return card;
}
