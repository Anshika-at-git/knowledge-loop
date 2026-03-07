import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CourseCard } from "@/components/CourseCard";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Upload, Users, RefreshCw, Star, Zap } from "lucide-react";
import { Link } from "react-router-dom";

import type { Easing } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as Easing },
  }),
};

const featuredCourses = [
  { title: "Organic Chemistry Crash Course", creator: "Priya Sharma", category: "Chemistry", thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=340&fit=crop", likes: 234, views: 1800, duration: "45 min", tags: ["Chemistry", "Organic"] },
  { title: "Data Structures in Python", creator: "Arjun Mehta", category: "Computer Science", thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910auj9?w=600&h=340&fit=crop", likes: 456, views: 3200, duration: "1h 20m", tags: ["Python", "DSA"] },
  { title: "Calculus Made Simple", creator: "Sarah Chen", category: "Mathematics", thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=340&fit=crop", likes: 189, views: 1500, duration: "30 min", tags: ["Math", "Calculus"] },
  { title: "Modern History Notes", creator: "Ravi Kumar", category: "History", thumbnail: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=340&fit=crop", likes: 312, views: 2100, duration: "55 min", tags: ["History", "Modern"] },
];

const features = [
  { icon: BookOpen, title: "Learn Anything", desc: "Access thousands of student-made courses, notes, and study materials.", color: "bg-kl-blue/10 text-kl-blue" },
  { icon: Upload, title: "Share Knowledge", desc: "Upload your own videos, notes, and documents to help fellow students.", color: "bg-kl-purple/10 text-kl-purple" },
  { icon: Users, title: "Community Driven", desc: "Follow creators, comment, and engage with a vibrant learning community.", color: "bg-kl-green/10 text-kl-green" },
  { icon: RefreshCw, title: "Continuous Loop", desc: "Every learner becomes a teacher — knowledge keeps flowing.", color: "bg-kl-orange/10 text-kl-orange" },
];

const steps = [
  { num: "01", title: "Create Your Profile", desc: "Sign up and tell us about your skills and interests.", gradient: "gradient-primary" },
  { num: "02", title: "Explore & Learn", desc: "Browse courses, watch videos, and download notes from peers.", gradient: "gradient-cool" },
  { num: "03", title: "Share & Teach", desc: "Upload your own materials and help others learn.", gradient: "gradient-warm" },
];

const testimonials = [
  { name: "Ananya Patel", role: "Engineering Student", text: "Knowledge Loop helped me ace my exams. The peer notes are incredibly detailed!", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face" },
  { name: "James Wilson", role: "Medical Student", text: "I both learn and teach here. It's amazing to see my notes helping hundreds of students.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" },
  { name: "Meera Singh", role: "Design Student", text: "The community is so supportive. I've found the best study resources here.", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-kl-blue/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-kl-purple/20 rounded-full blur-3xl animate-pulse-glow" />

        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <motion.div
            initial="hidden"
            animate="visible"
            className="max-w-3xl mx-auto text-center space-y-6"
          >
            <motion.div custom={0} variants={fadeUp} className="inline-flex items-center gap-2 bg-kl-blue/10 text-kl-blue px-4 py-2 rounded-full text-sm font-medium">
              <Zap className="h-4 w-4" />
              Peer Learning Platform for Students
            </motion.div>

            <motion.h1 custom={1} variants={fadeUp} className="text-4xl sm:text-5xl md:text-7xl font-display font-bold leading-tight">
              Learn. Teach.{" "}
              <span className="gradient-text">Grow Together.</span>
            </motion.h1>

            <motion.p custom={2} variants={fadeUp} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              A collaborative platform where students freely exchange knowledge by both learning and teaching, creating a continuous loop of peer education.
            </motion.p>

            <motion.div custom={3} variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/explore">
                <Button variant="gradient" size="xl">
                  Start Learning <ArrowRight className="h-5 w-5 ml-1" />
                </Button>
              </Link>
              <Link to="/upload">
                <Button variant="gradient-outline" size="xl">
                  Share Knowledge
                </Button>
              </Link>
            </motion.div>

            <motion.div custom={4} variants={fadeUp} className="flex items-center justify-center gap-6 pt-8 text-sm text-muted-foreground">
              <span className="flex items-center gap-1"><Star className="h-4 w-4 text-kl-yellow" /> 10k+ Students</span>
              <span className="flex items-center gap-1"><BookOpen className="h-4 w-4 text-kl-green" /> 5k+ Resources</span>
              <span className="flex items-center gap-1"><Users className="h-4 w-4 text-kl-purple" /> 100+ Subjects</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.h2 custom={0} variants={fadeUp} className="text-3xl md:text-4xl font-display font-bold">Why Knowledge Loop?</motion.h2>
            <motion.p custom={1} variants={fadeUp} className="text-muted-foreground mt-3 max-w-lg mx-auto">
              Everything you need to learn from peers and share your expertise.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`h-12 w-12 rounded-xl ${f.color} flex items-center justify-center mb-4`}>
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.h2 custom={0} variants={fadeUp} className="text-3xl md:text-4xl font-display font-bold">How It Works</motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="text-center space-y-4"
              >
                <div className={`inline-flex h-16 w-16 rounded-2xl ${step.gradient} items-center justify-center`}>
                  <span className="text-primary-foreground font-display text-xl font-bold">{step.num}</span>
                </div>
                <h3 className="font-display font-semibold text-xl">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured content */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex items-center justify-between mb-8">
            <motion.h2 custom={0} variants={fadeUp} className="text-3xl md:text-4xl font-display font-bold">Trending Courses</motion.h2>
            <Link to="/explore">
              <Button variant="ghost">View all <ArrowRight className="h-4 w-4 ml-1" /></Button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course, i) => (
              <motion.div key={course.title} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
                <CourseCard {...course} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.h2 custom={0} variants={fadeUp} className="text-3xl md:text-4xl font-display font-bold">What Students Say</motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-card rounded-2xl p-6 border border-border shadow-sm"
              >
                <p className="text-muted-foreground mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-sm">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="gradient-primary rounded-3xl p-12 md:p-16 text-center text-primary-foreground"
          >
            <motion.h2 custom={0} variants={fadeUp} className="text-3xl md:text-4xl font-display font-bold mb-4">
              Ready to join the loop?
            </motion.h2>
            <motion.p custom={1} variants={fadeUp} className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
              Start learning from peers and sharing your own knowledge today.
            </motion.p>
            <motion.div custom={2} variants={fadeUp}>
              <Link to="/signup">
                <Button variant="secondary" size="xl" className="font-bold">
                  Get Started Free <ArrowRight className="h-5 w-5 ml-1" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
