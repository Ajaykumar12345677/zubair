"use client";

import { motion } from "framer-motion";
import { Shield, BookOpen, Code, FileSearch, BarChart3, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { useAuth } from "@/hooks/use-auth";

export default function LandingPage() {
  const { user } = useAuth();
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.15)_0%,transparent_50%)]" />
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20"
            >
              <Shield className="h-4 w-4" />
              <span>Next-Gen Academic Integrity System</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
            >
              Verify with <span className="text-gradient">Intelligence</span>, Not Just Scans.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl mx-auto"
            >
              TrustVerify Engine leverages section-aware analysis and keyword-guided logic
              to provide deeper, faster, and more accurate academic document verification.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link
                href={user ? "/dashboard" : "/login"}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient text-white font-bold text-lg hover:shadow-lg hover:shadow-primary/25 transition-all group"
              >
                {user ? "Go to Dashboard" : "Get Started Now"} <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#features"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-secondary font-bold text-lg hover:bg-secondary/80 transition-all"
              >
                View Features
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why TrustVerify Engine?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our TOC-aware processing engine understands the context of each section,
              minimizing false positives and highlighting critical issues.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {[
              {
                icon: <Code className="h-8 w-8 text-purple-500" />,
                title: "Smart Code Detection",
                desc: "Isolates and analyzes source code using token-based similarity, perfect for technical projects."
              },
              {
                icon: <BarChart3 className="h-8 w-8 text-emerald-500" />,
                title: "Weighted Scoring",
                desc: "Accurate results through differential weighting of sections based on their academic importance."
              },
              {
                icon: <Shield className="h-8 w-8 text-orange-500" />,
                title: "AI & Plagiarism",
                desc: "Multi-layered detection for AI-generated text, paraphrasing, and direct content copying."
              },
              {
                icon: <FileSearch className="h-8 w-8 text-pink-500" />,
                title: "Comprehensive Reports",
                desc: "Detailed section-wise originality breakdown with downloadable PDF summaries for faculty review."
              }
            ].map((f, i) => (
              <motion.div
                key={i}
                variants={item}
                className="premium-card rounded-2xl p-8 hover:-translate-y-1"
              >
                <div className="mb-6 p-3 rounded-xl bg-secondary inline-block">{f.icon}</div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Internal Accuracy", value: "99.2%" },
              { label: "Processing Speed", value: "3x Faster" },
              { label: "System Reliability", value: "High" },
              { label: "Reports Verified", value: "1,240+" }
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">{s.value}</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">TrustVerify Engine</span>
          </div>
          <p className="text-muted-foreground text-sm">
            © 2025 TrustVerify Engine. Built for Academic Excellence.
          </p>
        </div>
      </footer>
    </div>
  );
}
