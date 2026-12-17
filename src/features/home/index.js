"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Icons } from "@/lib/lucide-icons";
import { ALL_TOOLS } from "@/features/tools-hub/constants/allToolsRegistry";
import { getFAQSchema, JsonLd } from "@/seo/structured-data";
import { getToolBrandIcon } from "@/components/icons/ToolBrandIcons";

export default function HomeFeature() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [openFaqIndex, setOpenFaqIndex] = useState(0); // Accordion state, first FAQ open by default
  const searchInputRef = useRef(null);
  const searchContainerRef = useRef(null);

  // Dynamic counts from registry
  const pdfCount = ALL_TOOLS.filter(t => t.group === "PDF Tools" && t.status === "live").length;
  const calculatorsCount = ALL_TOOLS.filter(t => t.group === "Calculators" && t.status === "live").length;
  const textCount = ALL_TOOLS.filter(t => t.group === "Text Tools" && t.status === "live").length;
  const imageCount = ALL_TOOLS.filter(t => t.group === "Image Tools" && t.status === "live").length;

  // Filter tools by popular/featured
  const featuredTools = ALL_TOOLS.filter(t => 
    t.status === "live" && ["pdf-to-word", "gpa-calculator", "word-counter", "image-compressor", "zakat-calculator"].includes(t.id)
  );

  const popularCalculators = ALL_TOOLS.filter(t => 
    t.group === "Calculators" && t.status === "live" && ["gpa-calculator", "cgpa-calculator", "sgpa-calculator", "merit-calculator", "required-gpa-calculator"].includes(t.id)
  );

  // Search filter effect
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      setFocusedIndex(-1);
      return;
    }

    const query = searchQuery.toLowerCase();
    const matches = ALL_TOOLS.filter(tool => {
      const nameMatch = tool.name.toLowerCase().includes(query);
      const descMatch = (tool.description || "").toLowerCase().includes(query);
      const groupMatch = tool.group.toLowerCase().includes(query);
      const catMatch = (tool.category || "").toLowerCase().includes(query);
      const kwMatch = (tool.keywords || "").toLowerCase().includes(query);
      
      return nameMatch || descMatch || groupMatch || catMatch || kwMatch;
    });

    // Sort live tools first
    const sortedMatches = matches.sort((a, b) => {
      if (a.status === "live" && b.status !== "live") return -1;
      if (a.status !== "live" && b.status === "live") return 1;
      return 0;
    });

    setSearchResults(sortedMatches);
    setFocusedIndex(-1);
  }, [searchQuery]);

  // Click outside search container to close/clear
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
        setSearchQuery("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Keyboard controls
  const handleKeyDown = (e) => {
    if (searchResults.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIndex(prev => (prev < searchResults.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIndex(prev => (prev > 0 ? prev - 1 : searchResults.length - 1));
    } else if (e.key === "Enter") {
      if (focusedIndex >= 0 && focusedIndex < searchResults.length) {
        e.preventDefault();
        const selectedTool = searchResults[focusedIndex];
        if (selectedTool.status === "live") {
          window.location.href = `/${selectedTool.slug}`;
        }
      }
    } else if (e.key === "Escape") {
      setSearchQuery("");
      searchInputRef.current?.blur();
    }
  };

  const getDynamicIcon = (iconName, size = 20, className = "") => {
    const IconComp = Icons[iconName] || Icons.FileText;
    return <IconComp size={size} className={className} />;
  };

  // FAQ Schema content
  const faqs = [
    {
      question: "Is SnapFreeTools free to use?",
      answer: "Yes, SnapFreeTools is completely free to use. All of our utility calculators, image compressors, PDF converters, and text tools are available without any subscriptions, hidden fees, or registration requirements."
    },
    {
      question: "Do I need to create an account?",
      answer: "No registration is required. You can start using any of our tools immediately without providing your email address or creating an account."
    },
    {
      question: "Are uploaded files stored?",
      answer: "Privacy is a core priority of our platform. For many browser-based tools, files are processed locally on your device and are never uploaded to a server. For tools that require server-side conversion or analysis, files are kept temporarily in memory and deleted immediately after processing."
    },
    {
      question: "Which tools are currently available?",
      answer: "Our live tools include the PDF to Word converter, semester GPA and CGPA calculators, character and word counter, and the browser-based image compressor. Additional tools in each category are currently in active development."
    },
    {
      question: "Can I use SnapFreeTools on mobile?",
      answer: "Yes, SnapFreeTools is fully responsive and optimized for mobile devices, tablets, and desktop viewports alike."
    },
    {
      question: "Does PDF to Word support scanned documents and OCR?",
      answer: "Yes, our PDF to Word converter detects scanned pages and provides a local English OCR option to extract text content, converting it into editable DOCX format where possible."
    }
  ];

  const getFeaturedToolStyle = (toolId) => {
    switch (toolId) {
      case "gpa-calculator":
        return {
          bg: "bg-blue-50",
          arrowBg: "bg-blue-50 text-blue-600 group-hover:bg-blue-100",
          icon: (
            <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
              <rect x="6" y="12" width="24" height="20" rx="4" fill="#2563EB" />
              <rect x="10" y="16" width="16" height="4" rx="1.5" fill="#DBEAFE" />
              <circle cx="12" cy="24" r="1.6" fill="#FFFFFF" />
              <circle cx="18" cy="24" r="1.6" fill="#FFFFFF" />
              <circle cx="24" cy="24" r="1.6" fill="#FFFFFF" />
              <circle cx="12" cy="28.5" r="1.6" fill="#FFFFFF" />
              <circle cx="18" cy="28.5" r="1.6" fill="#FFFFFF" />
              <rect x="22.4" y="26.9" width="3.2" height="3.2" rx="1" fill="#F59E0B" />
              <path d="M18 3L6 8.5L18 14L30 8.5L18 3Z" fill="#1E40AF" />
              <path d="M27 10V15" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ),
        };
      case "zakat-calculator":
        return {
          bg: "bg-emerald-50",
          arrowBg: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100",
          icon: (
            <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
              <rect x="5" y="6" width="20" height="24" rx="4" fill="#10B981" />
              <path d="M11 13H19L14 18L19 23H11" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <circle cx="25.5" cy="24.5" r="6.5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
              <path d="M25.5 21.5V27.5M23.5 23.2H27.2M23.5 25.8H27.2" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ),
        };
      case "pdf-to-word":
        return {
          bg: "bg-rose-50",
          arrowBg: "bg-rose-50 text-rose-600 group-hover:bg-rose-100",
          icon: (
            <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
              <rect x="4" y="6" width="16" height="20" rx="3.5" fill="#EF4444" />
              <text x="12" y="18.5" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#FFFFFF">PDF</text>
              <rect x="16" y="10" width="16" height="20" rx="3.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x="24" y="23" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#FFFFFF">W</text>
            </svg>
          ),
        };
      case "word-counter":
        return {
          bg: "bg-sky-50",
          arrowBg: "bg-sky-50 text-sky-600 group-hover:bg-sky-100",
          icon: (
            <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
              <rect x="6" y="5" width="22" height="26" rx="4" fill="#3B82F6" />
              <rect x="10" y="10" width="14" height="2.4" rx="1.2" fill="#FFFFFF" />
              <rect x="10" y="15.5" width="11" height="2.4" rx="1.2" fill="#DBEAFE" />
              <rect x="10" y="21" width="8" height="2.4" rx="1.2" fill="#DBEAFE" />
              <circle cx="25.5" cy="24.5" r="6" fill="#10B981" stroke="#FFFFFF" strokeWidth="1.5" />
              <text x="25.5" y="26.8" textAnchor="middle" fontSize="6.5" fontWeight="bold" fill="#FFFFFF">123</text>
            </svg>
          ),
        };
      case "image-compressor":
      default:
        return {
          bg: "bg-purple-50",
          arrowBg: "bg-purple-50 text-purple-600 group-hover:bg-purple-100",
          icon: (
            <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
              <rect x="5" y="7" width="26" height="22" rx="4.5" fill="#8B5CF6" />
              <circle cx="12.5" cy="14" r="2.5" fill="#FDE047" />
              <path d="M8 25L14.5 18.5L19.5 23L23.5 19.5L28 25H8Z" fill="#EDE9FE" />
            </svg>
          ),
        };
    }
  };

  return (
    <>
      <JsonLd schema={getFAQSchema(faqs)} />
      <div id="home-page" className="bg-slate-50/50 min-h-screen pb-16">
        
        {/* HERO SECTION */}
        <section
          className="relative pt-12 pb-14 px-4 sm:px-6 lg:px-8 border-b border-slate-200/60 bg-white bg-cover bg-center bg-no-repeat z-20"
          style={{ backgroundImage: "url('/assets/images/home/hero%20section.png')" }}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Column */}
            <div className="lg:col-span-7 text-left space-y-5">
              <span className="inline-flex items-center gap-1.5 py-1.5 px-3.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold tracking-wide select-none shadow-xs">
                <Icons.Zap size={13} className="fill-emerald-500 text-emerald-500" />
                100% Free &bull; No Signup &bull; No Limits
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-black text-slate-900 tracking-tight leading-[1.12]">
                Free Online Tools for <br className="hidden sm:block" />
                <span className="text-emerald-600">Faster,</span>{" "}
                <span className="text-amber-500 underline decoration-amber-400/70 decoration-4 underline-offset-8">
                  Smarter Work
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed font-medium">
                A growing collection of powerful online tools to work with PDFs, images, text, calculators and more &ndash; fast, simple and free.
              </p>

              {/* SEARCH BAR */}
              <div ref={searchContainerRef} className="max-w-xl pt-2 relative z-30">
                <div className="relative flex items-center bg-white border border-slate-200 rounded-full p-1.5 shadow-md focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/15 transition-all">
                  <Icons.Search size={18} className="ml-3.5 text-slate-400 shrink-0" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search for tools... (e.g. Merge PDF, Word Counter, Calculator)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    aria-label="Search SnapFreeTools Directory"
                    className="w-full px-3 py-2 bg-transparent text-slate-800 placeholder-slate-400 focus:outline-none text-sm font-medium"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="mr-2 text-slate-400 hover:text-slate-600 text-xs font-bold px-1.5"
                    >
                      ESC
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const firstLive = searchResults.find((t) => t.status === "live");
                      if (firstLive) {
                        window.location.href = `/${firstLive.slug}`;
                      } else {
                        searchInputRef.current?.focus();
                      }
                    }}
                    className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-full transition-all flex items-center gap-1.5 shrink-0 shadow-sm cursor-pointer"
                  >
                    Search
                    <Icons.ArrowRight size={15} />
                  </button>
                </div>

                {/* Suggestions dropdown */}
                <AnimatePresence>
                  {searchQuery.trim().length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 shadow-2xl rounded-2xl z-50 max-h-72 overflow-y-auto text-left"
                    >
                      {searchResults.length > 0 ? (
                        <div className="p-2 space-y-1">
                          {searchResults.map((tool, idx) => {
                            const isLive = tool.status === "live";
                            const isFocused = idx === focusedIndex;

                            if (isLive) {
                              return (
                                <Link
                                  key={tool.id}
                                  href={`/${tool.slug}`}
                                  className={`flex items-center gap-3 p-2.5 rounded-xl transition-all ${isFocused ? "bg-emerald-50 text-emerald-900" : "hover:bg-slate-50 text-slate-700"}`}
                                >
                                  <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                                    {getDynamicIcon(tool.icon, 16)}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <h4 className="text-xs font-bold truncate">{tool.name}</h4>
                                    <p className="text-[10px] text-slate-500 truncate">{tool.description}</p>
                                  </div>
                                  <Icons.ArrowRight size={14} className="text-slate-400" />
                                </Link>
                              );
                            }

                            return (
                              <div
                                key={tool.id}
                                className="flex items-center gap-3 p-2.5 rounded-xl cursor-not-allowed select-none opacity-60 text-slate-400"
                              >
                                <div className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
                                  {getDynamicIcon(tool.icon, 16)}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="text-xs font-bold truncate">{tool.name}</h4>
                                  <p className="text-[10px] text-slate-400 truncate">{tool.description}</p>
                                </div>
                                <span className="text-[8px] font-extrabold uppercase bg-slate-100 px-1.5 py-0.5 rounded text-slate-500 tracking-wider">Soon</span>
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="p-8 text-center text-slate-400 text-xs font-bold">
                          No matching tools found.
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Trust / Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 max-w-xl">
                <div className="flex items-center gap-2.5">
                  <Icons.Zap size={18} className="text-emerald-600 fill-emerald-500 shrink-0" />
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">62+</div>
                    <div className="text-[11px] text-slate-500 font-medium">Tools Available</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Icons.ShieldCheck size={18} className="text-emerald-600 shrink-0" />
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">100% Free</div>
                    <div className="text-[11px] text-slate-500 font-medium">No Hidden Charges</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Icons.Zap size={18} className="text-emerald-600 shrink-0" />
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">No Signup</div>
                    <div className="text-[11px] text-slate-500 font-medium">Use Instantly</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Icons.CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">Works Everywhere</div>
                    <div className="text-[11px] text-slate-500 font-medium">Desktop, Tablet &amp; Mobile</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <img
                src="/assets/images/home/snapfreetools-orbit.svg"
                alt="SnapFreeTools Online Productivity Suite"
                width={640}
                height={450}
                fetchPriority="high"
                className="w-full max-w-md lg:max-w-lg h-auto object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </section>

        {/* FEATURED TOOLS LIST */}
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 pt-10 pb-12">
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center py-1 px-3 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-[11px] font-extrabold uppercase tracking-wider select-none">
                Featured Tools
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Start with our most popular <span className="text-emerald-600">free tools.</span>
              </h2>
            </div>
            <Link
              href="/calculators"
              className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1.5 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg px-2 py-1 transition-colors"
            >
              Browse Calculators
              <Icons.ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {featuredTools.map((tool) => {
              const style = getFeaturedToolStyle(tool.id);
              return (
                <Link
                  key={tool.id}
                  href={`/${tool.slug}`}
                  className="py-5 border-b border-slate-200/80 flex items-center gap-4 group outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-xl px-2 -mx-2 hover:bg-slate-50/70 transition-colors"
                >
                  <div className={`w-14 h-14 rounded-2xl ${style.bg} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-200 motion-reduce:transform-none`}>
                    {style.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors truncate">
                      {tool.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium line-clamp-2 mt-0.5">
                      {tool.description}
                    </p>
                  </div>
                  <div className={`w-9 h-9 rounded-full ${style.arrowBg} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none`}>
                    <Icons.ArrowRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* BROWSE BY CATEGORY */}
        <section className="relative bg-gradient-to-b from-slate-50/60 via-white to-emerald-50/30 border-y border-slate-200/50 py-14 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 relative z-10">
            <div className="text-center mb-10 space-y-2.5">
              <span className="inline-flex items-center gap-1.5 py-1 px-3.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold tracking-wide select-none">
                <Icons.LayoutGrid size={13} className="text-emerald-600" />
                Browse by Category
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Browse Tools by <span className="text-emerald-600">Category</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto font-medium">
                Find the right tool for your task, organized into simple categories.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

              {/* PDF Category */}
              <Link
                href="/pdf-tools"
                className="relative overflow-hidden p-6 rounded-3xl border border-rose-100 hover:border-rose-200 shadow-sm hover:shadow-xl transition-all duration-300 group outline-none focus-visible:ring-2 focus-visible:ring-rose-500 flex flex-col justify-between bg-white"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[length:100%_100%] bg-center bg-no-repeat scale-105 pointer-events-none"
                  style={{ backgroundImage: "url('/assets/images/home/categorypdf.png')" }}
                />
                <div className="relative z-10">
                  <h3 className="sr-only">PDF Tools</h3>
                  <img
                    src="/assets/icons/pdf-icons-with-text-slow.svg"
                    alt="PDF Tools"
                    width={280}
                    height={126}
                    className="w-full h-auto object-contain mb-1.5"
                  />
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed font-medium line-clamp-2">
                    Convert, merge, split and manage PDF files with ease.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between relative z-10">
                  <span className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold shadow-xs">
                    {pdfCount} Tools
                    <Icons.ArrowRight size={13} />
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-rose-600 group-hover:translate-x-0.5 transition-transform">
                    <Icons.ArrowRight size={15} />
                  </span>
                </div>
              </Link>

              {/* Calculators Category */}
              <Link
                href="/calculators"
                className="relative overflow-hidden p-6 rounded-3xl border border-blue-100 hover:border-blue-200 shadow-sm hover:shadow-xl transition-all duration-300 group outline-none focus-visible:ring-2 focus-visible:ring-blue-500 flex flex-col justify-between bg-white"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[length:100%_100%] bg-center bg-no-repeat scale-105 pointer-events-none"
                  style={{ backgroundImage: "url('/assets/images/home/categorycaclutor.png')" }}
                />
                <div className="relative z-10">
                  <h3 className="sr-only">Calculators</h3>
                  <img
                    src="/assets/icons/calculator-icons-with-text.svg"
                    alt="Calculators"
                    width={280}
                    height={126}
                    className="w-full h-auto object-contain mb-1.5"
                  />
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed font-medium line-clamp-2">
                    Perform everyday and advanced calculations instantly.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between relative z-10">
                  <span className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold shadow-xs">
                    {calculatorsCount} Tools
                    <Icons.ArrowRight size={13} />
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-blue-600 group-hover:translate-x-0.5 transition-transform">
                    <Icons.ArrowRight size={15} />
                  </span>
                </div>
              </Link>

              {/* Text Category */}
              <Link
                href="/word-counter"
                className="relative overflow-hidden p-6 rounded-3xl border border-emerald-100 hover:border-emerald-200 shadow-sm hover:shadow-xl transition-all duration-300 group outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 flex flex-col justify-between bg-white"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[length:100%_100%] bg-center bg-no-repeat scale-105 pointer-events-none"
                  style={{ backgroundImage: "url('/assets/images/home/categorytext.png')" }}
                />
                <div className="relative z-10">
                  <h3 className="sr-only">Text Tools</h3>
                  <img
                    src="/assets/icons/text-tools-expanded-animated.svg"
                    alt="Text Tools"
                    width={280}
                    height={126}
                    className="w-full h-auto object-contain mb-1.5"
                  />
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed font-medium line-clamp-2">
                    Analyze, format, convert and transform text quickly.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between relative z-10">
                  <span className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold shadow-xs">
                    {textCount} Tools
                    <Icons.ArrowRight size={13} />
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-emerald-600 group-hover:translate-x-0.5 transition-transform">
                    <Icons.ArrowRight size={15} />
                  </span>
                </div>
              </Link>

              {/* Image Category */}
              <Link
                href="/image-compressor"
                className="relative overflow-hidden p-6 rounded-3xl border border-purple-100 hover:border-purple-200 shadow-sm hover:shadow-xl transition-all duration-300 group outline-none focus-visible:ring-2 focus-visible:ring-purple-500 flex flex-col justify-between bg-white"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[length:100%_100%] bg-center bg-no-repeat scale-105 pointer-events-none"
                  style={{ backgroundImage: "url('/assets/images/home/categoryimg.png')" }}
                />
                <div className="relative z-10">
                  <h3 className="sr-only">Image Tools</h3>
                  <img
                    src="/assets/icons/image-tools-expanded-animated.svg"
                    alt="Image Tools"
                    width={280}
                    height={126}
                    className="w-full h-auto object-contain mb-1.5"
                  />
                  <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed font-medium line-clamp-2">
                    Compress, convert, resize and edit images online.
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between relative z-10">
                  <span className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold shadow-xs">
                    {imageCount} Tools
                    <Icons.ArrowRight size={13} />
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-purple-600 group-hover:translate-x-0.5 transition-transform">
                    <Icons.ArrowRight size={15} />
                  </span>
                </div>
              </Link>

            </div>
          </div>
        </section>

        {/* WHY SNAPFREETOOLS */}
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center py-1 px-3 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-[11px] font-extrabold uppercase tracking-wider select-none">
              Why SnapFreeTools
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
              Fast, private utility tools <span className="text-emerald-600">without boundaries</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
              We design premium and fast browser-side utility widgets to minimize server uploads and preserve file control.
            </p>
            <div className="pt-1">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 transition-colors group"
              >
                Read our mission
                <Icons.ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-emerald-200 shadow-xs hover:shadow-md transition-all space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center select-none">
                <Icons.Zap size={20} />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">Fast and Simple</h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                Clean interfaces calculate values instantly directly inside your browser.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-md transition-all space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center select-none">
                <Icons.Shield size={20} />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">Privacy-Conscious</h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                Data is processed directly on your device, ensuring maximum privacy.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-amber-200 shadow-xs hover:shadow-md transition-all space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center select-none">
                <Icons.UserCheck size={20} />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">No Unnecessary Signup</h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                All tools are free to use instantly without registration barriers.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-purple-200 shadow-xs hover:shadow-md transition-all space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center select-none">
                <Icons.MonitorSmartphone size={20} />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">Works Across Devices</h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
                Access calculators and tools seamlessly on mobile, tablet, and desktop.
              </p>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 py-12">
          <div className="bg-emerald-50/50 border border-emerald-100/80 rounded-3xl px-6 py-10 sm:px-10 sm:py-12 text-center">
            <div className="mb-10 space-y-2">
              <span className="inline-flex items-center py-1 px-3 rounded-full bg-white border border-emerald-200/80 text-emerald-700 text-[11px] font-extrabold uppercase tracking-wider select-none">
                Workflow
              </span>
              <div className="flex items-center justify-center gap-4">
                <span className="hidden sm:block h-px w-16 bg-emerald-200" />
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Three <span className="text-emerald-600">Simple Steps</span>
                </h2>
                <span className="hidden sm:block h-px w-16 bg-emerald-200" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              {/* Curved dashed arrow 1 -> 2 */}
              <svg
                viewBox="0 0 120 32"
                className="hidden md:block absolute top-6 left-[27%] w-24 h-7 text-emerald-400 pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 22C36 4 84 4 114 20"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
                <path
                  d="M108 14l6 6-8 1"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Curved dashed arrow 2 -> 3 */}
              <svg
                viewBox="0 0 120 32"
                className="hidden md:block absolute top-6 right-[27%] w-24 h-7 text-emerald-400 pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 22C36 4 84 4 114 20"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
                <path
                  d="M108 14l6 6-8 1"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <div className="space-y-4">
                <div className="w-20 h-20 rounded-full bg-emerald-100/80 flex items-center justify-center mx-auto relative">
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-extrabold flex items-center justify-center shadow-xs select-none">
                    1
                  </span>
                  <Icons.Search size={28} className="text-emerald-600" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-slate-900">Choose a Tool</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto font-medium">
                    Select a category or search our directory to find your target tool.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="w-20 h-20 rounded-full bg-emerald-100/80 flex items-center justify-center mx-auto relative">
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-extrabold flex items-center justify-center shadow-xs select-none">
                    2
                  </span>
                  <Icons.FileText size={28} className="text-emerald-600" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-slate-900">Add Information or File</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto font-medium">
                    Paste raw text, input grade parameters, or select your document.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="w-20 h-20 rounded-full bg-emerald-100/80 flex items-center justify-center mx-auto relative">
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-extrabold flex items-center justify-center shadow-xs select-none">
                    3
                  </span>
                  <svg viewBox="0 0 24 24" className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-extrabold text-slate-900">Download Result</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xs mx-auto font-medium">
                    Get converted outputs or calculated scores instantly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AUDIENCE USE CASES */}
        <section
          className="relative bg-cover bg-center bg-no-repeat py-14 overflow-hidden"
          style={{ backgroundImage: "url('/assets/images/home/Made%20for%20Everyone.png')" }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-slate-50/95 to-transparent pointer-events-none"
          />
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 relative z-10">
          <div className="text-center mb-10 space-y-2">
            <span className="inline-flex items-center py-1 px-3 rounded-full bg-orange-50 border border-orange-200/80 text-orange-600 text-[11px] font-extrabold uppercase tracking-wider select-none">
              Made for Everyone
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Tailored for <span className="text-orange-500">Diverse Workflows</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 select-none">
                <Icons.GraduationCap size={20} />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">Students</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                Calculate semester GPA, CGPA, SGPA, and admission aggregate merits.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-emerald-200 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 select-none">
                <Icons.Briefcase size={20} />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">Professionals</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                Execute document workflows including layout-friendly PDF conversions.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-purple-200 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 select-none">
                <Icons.Palette size={20} />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">Creators</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                Optimize assets using browser-side quality compression and text casing analysis.
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-amber-200 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 select-none">
                <Icons.Heart size={20} />
              </div>
              <h3 className="text-sm font-extrabold text-slate-900">Everyday Users</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
                Access quick utility widgets without installation or memberships.
              </p>
            </div>
          </div>
          </div>
        </section>

        {/* PDF TO WORD SPOTLIGHT */}
        <section className="bg-gradient-to-b from-emerald-50/40 via-white to-white border-y border-emerald-100/80 py-14">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center py-1 px-3.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-[11px] font-extrabold uppercase tracking-wider select-none">
                Popular Converter &bull; Free OCR
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                <span className="text-orange-500">Free</span> PDF to Word Converter with{" "}
                <span className="text-orange-500">OCR</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                Convert regular and scanned PDFs into editable Word documents with free built-in OCR. Extract text from scanned pages in six languages, directly in your browser without uploading your files to a server.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-xs sm:text-sm text-slate-700 font-semibold">
                <li className="flex items-center gap-2">
                  <Icons.CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  Free built-in OCR
                </li>
                <li className="flex items-center gap-2">
                  <Icons.CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  Automatic scanned PDF detection
                </li>
                <li className="flex items-center gap-2">
                  <Icons.CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  6 supported OCR languages
                </li>
                <li className="flex items-center gap-2">
                  <Icons.CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  3 OCR quality modes
                </li>
                <li className="flex items-center gap-2">
                  <Icons.CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  Editable DOCX output
                </li>
                <li className="flex items-center gap-2">
                  <Icons.CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                  Private browser-based processing
                </li>
              </ul>

              <p className="text-xs text-slate-500 font-medium leading-relaxed">
                <span className="font-bold text-slate-700">Supported OCR languages:</span>{" "}
                English, Spanish, French, German, Italian, and Portuguese (non-English languages require an initial language data download).
              </p>

              <div className="pt-2 space-y-2.5">
                <Link
                  href="/pdf-to-word"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-full transition-all shadow-sm"
                >
                  Convert PDF to Word Free
                  <Icons.ArrowRight size={15} />
                </Link>
                <p className="text-[11px] sm:text-xs text-slate-500 font-semibold">
                  Up to 25 MB per file &bull; 10 OCR pages per document &bull; No signup required
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <img
                src="/assets/images/home/pdf-to-word-ocr-animated.svg"
                alt="Free PDF to Word Converter with Built-in OCR"
                width={640}
                height={390}
                loading="lazy"
                className="w-full max-w-lg h-auto object-contain"
              />
            </div>
          </div>
        </section>

        {/* POPULAR CALCULATORS */}
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 py-14">
          <div className="text-center md:text-left mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center py-1 px-3 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-[11px] font-extrabold uppercase tracking-wider select-none">
                GPA Scales
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Popular Student Calculators
              </h2>
            </div>
            <Link href="/calculators" className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1.5 transition-colors">
              View All Calculators
              <Icons.ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularCalculators.map((tool) => (
              <Link
                key={tool.id}
                href={`/${tool.slug}`}
                className="bg-white p-5 rounded-2xl border border-slate-200/80 hover:border-blue-200 shadow-xs hover:shadow-md transition-all group flex items-start gap-3.5 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center group-hover:scale-105 transition-transform shrink-0">
                  {getToolBrandIcon(tool.id, tool.group, "w-6 h-6")}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-blue-700 transition-colors truncate">{tool.name}</h3>
                    <Icons.ArrowRight size={14} className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1 line-clamp-2">{tool.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* PRIVACY FEATURE SECTION */}
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 pb-14">
          <div className="bg-[#08111F] text-white p-8 sm:p-10 rounded-3xl relative overflow-hidden border border-slate-800/80 shadow-xl">
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-transparent to-blue-500/10 pointer-events-none" />

            <div className="relative z-10 max-w-3xl space-y-5">
              <div className="w-11 h-11 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-400 flex items-center justify-center select-none">
                <Icons.Lock size={20} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight text-white">
                Your work stays under your control
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-medium">
                Many SnapFreeTools utilities process data locally in your browser, helping reduce unnecessary uploads and complicated workflows.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm font-semibold text-slate-200 select-none">
                <div className="flex items-center gap-2">
                  <Icons.CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  Browser-based processing where supported
                </div>
                <div className="flex items-center gap-2">
                  <Icons.CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  No unnecessary registration
                </div>
                <div className="flex items-center gap-2">
                  <Icons.CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  Clear file and tool limits
                </div>
                <div className="flex items-center gap-2">
                  <Icons.CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  Simple downloadable results
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-8 py-14 space-y-10">
          <div className="text-center space-y-2.5">
            <span className="inline-flex items-center gap-1.5 py-1 px-3.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-[11px] font-extrabold uppercase tracking-wider select-none">
              <Icons.HelpCircle size={13} className="text-orange-500" />
              Support FAQ
            </span>
            <div className="flex items-center justify-center gap-4">
              <span className="hidden sm:block h-px w-16 bg-emerald-200" />
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Frequently Asked <span className="text-orange-500">Questions</span>
              </h2>
              <span className="hidden sm:block h-px w-16 bg-emerald-200" />
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Find quick answers to common questions about SnapFreeTools.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = idx === openFaqIndex;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border overflow-hidden transition-all duration-200 ${
                      isOpen
                        ? "bg-emerald-50/60 border-emerald-200 shadow-sm"
                        : "bg-white border-slate-200/80 hover:border-emerald-200/60"
                    }`}
                  >
                    <h3 className="m-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${idx}`}
                        className="w-full px-5 py-4 text-left font-extrabold text-slate-900 text-sm flex justify-between items-center gap-4 hover:text-emerald-700 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-500 outline-none"
                      >
                        <span className="flex items-center gap-2.5">
                          <Icons.HelpCircle size={16} className="text-orange-500 shrink-0" />
                          {faq.question}
                        </span>
                        <Icons.ChevronDown
                          size={16}
                          className={`text-slate-400 transition-transform duration-200 shrink-0 ${
                            isOpen ? "rotate-180 text-orange-500" : ""
                          }`}
                        />
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-answer-${idx}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-medium pl-11">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <img
                src="/assets/images/home/faq-animated.svg"
                alt="SnapFreeTools Support FAQ"
                width={640}
                height={460}
                loading="lazy"
                className="w-full max-w-md h-auto object-contain"
              />
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="max-w-4xl mx-auto px-6 sm:px-8 text-center pb-8">
          <div className="bg-gradient-to-br from-emerald-50/80 via-white to-slate-50 border border-emerald-100 p-8 sm:p-10 rounded-3xl space-y-5 shadow-xs">
            <div className="space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Ready to get more done?</h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">Choose a free tool and start instantly.</p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-3">
              <Link
                href="/calculators"
                className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold rounded-full transition-all shadow-sm flex items-center justify-center gap-2"
              >
                Browse Calculators
                <Icons.ArrowRight size={15} />
              </Link>
              <Link
                href="/pdf-to-word"
                className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-slate-50 text-slate-800 text-xs sm:text-sm font-bold rounded-full transition-all border border-slate-200 flex items-center justify-center gap-2"
              >
                Try PDF to Word
              </Link>
            </div>
          </div>
        </section>

      </div>
    </>
  );
}
