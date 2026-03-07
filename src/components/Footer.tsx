import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold gradient-text">Knowledge Loop</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              A peer learning platform where every student can both learn and teach.
            </p>
          </div>

          {[
            { title: "Platform", links: [["Explore", "/explore"], ["Dashboard", "/dashboard"], ["Upload", "/upload"]] },
            { title: "Company", links: [["About", "#"], ["Blog", "#"], ["Careers", "#"]] },
            { title: "Support", links: [["Help Center", "#"], ["Privacy", "#"], ["Terms", "#"]] },
          ].map((section) => (
            <div key={section.title} className="space-y-3">
              <h4 className="font-display font-semibold">{section.title}</h4>
              <div className="flex flex-col gap-2">
                {section.links.map(([label, href]) => (
                  <Link key={label} to={href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Knowledge Loop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
