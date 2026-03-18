"use client";
import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Share2,
  Twitter,
  Linkedin,
  Github,
  ArrowLeft,
  MessageSquare,
  User,
  Heart,
  Send,
} from "lucide-react";

const BLOG_DATA = [
  {
    id: 1,
    title: "The Future of Web Development",
    date: "March 16, 2026",
    category: "Tech",
    excerpt:
      "Diving deep into how AI and Next.js 15 are changing the landscape.",
    content:
      "The landscape of web development is shifting towards AI-integrated workflows. With Next.js 15, Server Actions and PPR are becoming standard, allowing developers to create incredibly fast, dynamic experiences. The integration of edge computing ensures that global users experience near-zero latency.",
    image:
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 2,
    title: "The Dim Theme Advantage",
    date: "March 15, 2026",
    category: "Design",
    excerpt: "Why 'Light Dark' interfaces are taking over modern applications.",
    content:
      "Pure black backgrounds can cause eye strain due to extreme contrast. By using 'Dim' or 'Slate' themes—utilizing soft, deep blues and grays—we reduce visual fatigue while keeping the sleek, professional aesthetic of a dark mode. Sky blue accents provide perfect focal points.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 3,
    title: "Unified Mentor Project Guide",
    date: "March 14, 2026",
    category: "Career",
    excerpt:
      "A step-by-step breakdown of building professional portfolio projects.",
    content:
      "Building a portfolio requires attention to detail. This project demonstrates how to handle state in React, manage transitions with Framer Motion, and style responsive layouts using Tailwind CSS. Quality code and visual appeal are the keys to a successful submission.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000",
  },
];

export default function BlogApp() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [comments, setComments] = useState({});
  const [likes, setLikes] = useState({});
  const [formData, setFormData] = useState({ name: "", message: "" });
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }
  }, []);

  const filteredPosts = useMemo(() => {
    return BLOG_DATA.filter(
      (post) =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery]);

  const handleAddComment = (postId) => {
    if (!formData.name.trim() || !formData.message.trim()) return;
    const newComment = {
      name: formData.name,
      text: formData.message,
      time: "Just now",
    };
    setComments((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), newComment],
    }));
    setFormData({ name: "", message: "" });
  };

  const toggleLike = (postId) => {
    setLikes((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleShare = (platform, title) => {
    const text = encodeURIComponent(`Check out this insightful post: ${title}`);
    const url = encodeURIComponent(currentUrl);
    let shareUrl = "";

    if (platform === "twitter")
      shareUrl = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
    else if (platform === "linkedin")
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    else if (platform === "github") shareUrl = "https://github.com";

    if (shareUrl) window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-dimBg text-dimText font-sans selection:bg-dimAccent selection:text-dimBg">
      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 bg-dimBg/90 backdrop-blur-xl border-b border-white/5 p-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="text-2xl font-black text-dimText cursor-pointer tracking-tighter transition-transform"
            onClick={() => setSelectedPost(null)}
          >
            UM<span className="text-dimAccent">BLOG</span>
          </motion.div>

          <div className="relative w-full md:w-80 group">
            <Search className="absolute left-4 top-2.5 w-4 h-4 text-dimMuted group-focus-within:text-dimAccent transition-colors" />
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full bg-dimCard border border-white/10 rounded-full pl-12 pr-4 py-2 text-sm focus:border-dimAccent focus:ring-1 focus:ring-dimAccent outline-none transition-all text-dimText placeholder-dimMuted shadow-sm"
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <ul className="flex gap-4">
            {BLOG_DATA.map((post) => (
              <li key={post.id}>
                {/* 1. UPDATED POST BUTTONS: Dynamic Sky Blue hover, deep blue tap */}
                <motion.button
                  initial={{ backgroundColor: "#222531", color: "#F8FAFC" }}
                  whileHover={{
                    backgroundColor: "#38BDF8",
                    color: "#15171E",
                    y: -2,
                    boxShadow: "0px 8px 20px rgba(56,189,248,0.3)",
                  }}
                  whileTap={{
                    scale: 0.9,
                    backgroundColor: "#0284C7",
                    color: "#FFFFFF",
                  }}
                  onClick={() => setSelectedPost(post)}
                  className="text-[10px] font-bold uppercase border border-white/10 px-5 py-2 rounded-full cursor-pointer shadow-sm transition-colors duration-100"
                >
                  Post {post.id}
                </motion.button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-16 relative z-10">
        <AnimatePresence mode="wait">
          {selectedPost ? (
            /* --- SINGLE POST VIEW --- */
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="max-w-3xl mx-auto"
            >
              <motion.button
                whileHover={{ x: -5 }}
                onClick={() => setSelectedPost(null)}
                className="flex items-center gap-2 text-dimMuted hover:text-dimAccent mb-8 cursor-pointer font-bold transition-all"
              >
                <ArrowLeft size={18} /> Back to Feed
              </motion.button>

              <div className="relative h-[450px] rounded-[2rem] overflow-hidden border border-white/10 mb-10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                <img
                  src={selectedPost.image}
                  className="w-full h-full object-cover"
                  alt="Blog cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dimBg via-transparent to-transparent opacity-90" />
              </div>

              <div className="flex flex-wrap justify-between items-center mb-6 gap-4">
                <span className="bg-dimAccent/10 text-dimAccent px-5 py-1.5 rounded-full text-xs font-bold border border-dimAccent/30 uppercase tracking-widest">
                  {selectedPost.category}
                </span>

                {/* DYNAMIC SHARE BUTTONS */}
                <div className="flex items-center gap-3">
                  <span className="text-[10px] text-dimMuted uppercase font-bold tracking-widest">
                    Share:
                  </span>
                  <div className="flex gap-2">
                    <motion.button
                      onClick={() => handleShare("twitter", selectedPost.title)}
                      whileHover={{
                        y: -3,
                        backgroundColor: "#38BDF8",
                        color: "#15171E",
                      }}
                      whileTap={{ scale: 0.9, backgroundColor: "#0284C7" }}
                      className="p-2.5 bg-dimCard shadow-sm hover:shadow-md rounded-xl border border-white/10 cursor-pointer text-dimText transition-colors"
                    >
                      <Twitter size={16} />
                    </motion.button>
                    <motion.button
                      onClick={() =>
                        handleShare("linkedin", selectedPost.title)
                      }
                      whileHover={{
                        y: -3,
                        backgroundColor: "#38BDF8",
                        color: "#15171E",
                      }}
                      whileTap={{ scale: 0.9, backgroundColor: "#0284C7" }}
                      className="p-2.5 bg-dimCard shadow-sm hover:shadow-md rounded-xl border border-white/10 cursor-pointer text-dimText transition-colors"
                    >
                      <Linkedin size={16} />
                    </motion.button>
                    <motion.button
                      onClick={() => handleShare("github", selectedPost.title)}
                      whileHover={{
                        y: -3,
                        backgroundColor: "#38BDF8",
                        color: "#15171E",
                      }}
                      whileTap={{ scale: 0.9, backgroundColor: "#0284C7" }}
                      className="p-2.5 bg-dimCard shadow-sm hover:shadow-md rounded-xl border border-white/10 cursor-pointer text-dimText transition-colors"
                    >
                      <Github size={16} />
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* POST TITLE: Bulletproof CSS Gradient */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-black mb-6 leading-tight tracking-tight animate-text-gradient"
              >
                {selectedPost.title}
              </motion.h1>
              <p className="text-dimMuted text-lg leading-relaxed mb-10">
                {selectedPost.content}
              </p>

              {/* 2. UPDATED LIKE BUTTON: Soft blue tint on hover, deep blue on click */}
              <motion.button
                whileHover={{
                  scale: 1.03,
                  backgroundColor: likes[selectedPost.id]
                    ? "#7DD3FC"
                    : "rgba(56,189,248,0.15)", // Brighter if liked, tinted if not
                  borderColor: "#38BDF8",
                  color: likes[selectedPost.id] ? "#15171E" : "#38BDF8",
                  boxShadow: "0px 8px 20px rgba(56,189,248,0.25)",
                }}
                whileTap={{
                  scale: 0.92,
                  backgroundColor: "#0284C7",
                  color: "#FFFFFF",
                  borderColor: "#0284C7",
                }}
                onClick={() => toggleLike(selectedPost.id)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full border mb-16 cursor-pointer font-bold shadow-sm transition-colors duration-200
                  ${likes[selectedPost.id] ? "bg-dimAccent border-dimAccent text-dimBg" : "bg-dimCard border-white/10 text-dimMuted"}`}
              >
                <Heart
                  fill={likes[selectedPost.id] ? "currentColor" : "none"}
                  size={20}
                />
                {likes[selectedPost.id] ? "Appreciated" : "Show Appreciation"}
              </motion.button>

              {/* COMMENT SECTION */}
              <section className="bg-dimCard/50 backdrop-blur-md border border-white/5 p-10 rounded-[2rem] mb-20 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-dimAccent to-transparent opacity-30"></div>

                <div className="flex items-center gap-3 mb-8 text-dimText">
                  <MessageSquare size={24} className="text-dimAccent" />
                  <h3 className="text-2xl font-black uppercase tracking-tight">
                    Comments
                  </h3>
                </div>

                <div className="space-y-4 mb-10">
                  {comments[selectedPost.id]?.map((c, i) => (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      key={i}
                      className="bg-dimBg p-5 rounded-2xl border border-white/5 shadow-sm"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-dimAccent/20 rounded-full flex items-center justify-center text-xs uppercase font-bold text-dimAccent border border-dimAccent/30">
                          <User size={14} />
                        </div>
                        <p className="text-dimText text-sm font-bold">
                          {c.name}
                        </p>
                      </div>
                      <p className="text-dimMuted text-sm pl-11">{c.text}</p>
                    </motion.div>
                  ))}
                  {(!comments[selectedPost.id] ||
                    comments[selectedPost.id].length === 0) && (
                    <p className="text-dimMuted/60 text-sm italic">
                      Be the first to share your thoughts.
                    </p>
                  )}
                </div>

                <div className="grid gap-4">
                  <input
                    className="bg-dimBg border border-white/10 p-4 rounded-xl text-sm focus:border-dimAccent focus:ring-1 focus:ring-dimAccent outline-none transition-all text-dimText placeholder-dimMuted/50 shadow-sm"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                  <textarea
                    className="bg-dimBg border border-white/10 p-4 rounded-xl text-sm focus:border-dimAccent focus:ring-1 focus:ring-dimAccent outline-none h-32 resize-none transition-all text-dimText placeholder-dimMuted/50 shadow-sm"
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />

                  {/* 3. UPDATED POST COMMENT BUTTON: Lighter blue on hover, deep blue on click */}
                  <motion.button
                    initial={{ backgroundColor: "#38BDF8", color: "#15171E" }}
                    whileHover={{
                      scale: 1.02,
                      backgroundColor: "#7DD3FC", // A lighter, brighter Sky Blue
                      boxShadow: "0px 10px 20px rgba(56,189,248,0.4)",
                    }}
                    whileTap={{
                      scale: 0.95,
                      backgroundColor: "#0284C7", // A deep, satisfying click color
                      color: "#FFFFFF",
                    }}
                    onClick={() => handleAddComment(selectedPost.id)}
                    className="p-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors duration-100"
                  >
                    Post Comment <Send size={14} />
                  </motion.button>
                </div>
              </section>
            </motion.div>
          ) : (
            /* --- BLOG POSTS GRID --- */
            <div key="grid">
              <header className="text-center mb-24 relative">
                {/* MAIN TITLE: Bulletproof CSS Gradient */}
                <motion.h1
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="text-5xl md:text-[6rem] font-black leading-tight mb-6 tracking-tighter animate-text-gradient"
                >
                  SLATE & SKY
                </motion.h1>
                <p className="text-dimMuted font-bold text-xs uppercase tracking-[0.6em]">
                  A Soft Dark Space
                </p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {filteredPosts.map((post) => (
                  <motion.div
                    key={post.id}
                    whileHover={{
                      y: -12,
                      boxShadow: "0px 25px 50px rgba(0,0,0,0.6)",
                    }}
                    onClick={() => setSelectedPost(post)}
                    className="group bg-dimCard border border-white/5 rounded-[2rem] overflow-hidden cursor-pointer hover:border-dimAccent/50 transition-all duration-500 shadow-md"
                  >
                    <div className="h-64 overflow-hidden relative">
                      <img
                        src={post.image}
                        className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                        alt="post preview"
                      />
                      <div className="absolute inset-0 bg-dimBg/20 group-hover:opacity-0 transition-opacity"></div>
                      <div className="absolute top-5 left-5 bg-dimBg/90 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black text-dimAccent shadow-sm border border-white/10 uppercase tracking-widest">
                        {post.category}
                      </div>
                    </div>
                    <div className="p-8">
                      <p className="text-dimMuted/70 text-[10px] font-bold mb-3 uppercase tracking-widest">
                        {post.date}
                      </p>
                      <h2 className="text-2xl font-bold mb-4 text-dimText group-hover:text-dimAccent transition-colors leading-tight">
                        {post.title}
                      </h2>
                      <p className="text-dimMuted text-sm line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>

                      <div className="mt-8 flex items-center gap-2 text-dimAccent text-xs font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                        Read Article{" "}
                        <ArrowLeft className="rotate-180" size={14} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 text-center border-t border-white/5 mt-20 bg-dimBg">
        <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-dimMuted">
          Unified Mentor Blog Project
        </p>
      </footer>
    </div>
  );
}
