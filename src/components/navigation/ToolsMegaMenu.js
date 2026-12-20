import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Icons } from "@/lib/lucide-icons";
import {
  getCategoryIcon,
  getToolBrandIcon,
  getFeaturedIllustration,
} from "@/components/icons/ToolBrandIcons";
import {
  getGroupsByEcosystem,
  getLiveToolsCountForGroup,
  getSubcategoriesByGroup,
  getCuratedToolsForSubcategory,
  getFeaturedToolForGroup,
} from "./navigationIndex";

export default function ToolsMegaMenu({ onClose }) {
  // Dynamically extract groups for utility ecosystem
  const utilityGroups = useMemo(() => getGroupsByEcosystem("utility"), []);

  // Active group state (defaults to first available group, e.g. "PDF Tools" or "Calculators")
  const [activeGroup, setActiveGroup] = useState(() => utilityGroups[0] || "PDF Tools");

  // Dynamic hub URL helper based on group name
  const getGroupHubPath = (group) => {
    if (group === "PDF Tools") return "/pdf-tools";
    if (group === "Calculators") return "/calculators";
    if (group === "Text Tools") return "/tools#text-tools";
    if (group === "Image Tools") return "/tools#image-tools";
    if (group.includes("AI")) return "/ai-tools";
    return "/tools";
  };

  // Subcategories for active group
  const activeSubcategories = useMemo(
    () => getSubcategoriesByGroup(activeGroup),
    [activeGroup]
  );

  // Featured tool for active group
  const featuredTool = useMemo(
    () => getFeaturedToolForGroup(activeGroup),
    [activeGroup]
  );

  // Total tools count for active group (fast O(1) lookup)
  const totalGroupToolsCount = useMemo(
    () => getLiveToolsCountForGroup(activeGroup),
    [activeGroup]
  );

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const getCategoryTheme = (group) => {
    switch (group) {
      case "Calculators":
        return {
          active: "bg-blue-50 text-blue-800 border-blue-200/80 shadow-xs",
          badgeActive: "bg-blue-600 text-white",
          gradient: "from-blue-500/20",
        };
      case "PDF Tools":
        return {
          active: "bg-rose-50 text-rose-800 border-rose-200/80 shadow-xs",
          badgeActive: "bg-rose-600 text-white",
          gradient: "from-rose-500/20",
        };
      case "Text Tools":
        return {
          active: "bg-emerald-50 text-emerald-800 border-emerald-200/80 shadow-xs",
          badgeActive: "bg-emerald-600 text-white",
          gradient: "from-emerald-500/20",
        };
      case "Image Tools":
      default:
        return {
          active: "bg-purple-50 text-purple-800 border-purple-200/80 shadow-xs",
          badgeActive: "bg-purple-600 text-white",
          gradient: "from-purple-500/20",
        };
    }
  };

  const renderToolItem = (tool) => {
    const isLive = tool.status === "live" && !tool.future;

    if (!isLive) {
      return (
        <li
          key={tool.id}
          className="flex items-center justify-between gap-2 py-1.5 px-2 rounded-lg text-slate-400 cursor-not-allowed select-none text-xs"
        >
          <div className="flex items-center gap-2.5 truncate">
            <span className="w-8 h-6 rounded-md bg-slate-50 flex items-center justify-center shrink-0 opacity-60">
              {getToolBrandIcon(tool.id, activeGroup, "w-5 h-5")}
            </span>
            <span className="font-semibold truncate">{tool.name}</span>
          </div>
          <span className="text-[8px] bg-slate-100 text-slate-500 border border-slate-200/60 px-1.5 py-0.5 rounded font-extrabold uppercase shrink-0">
            Soon
          </span>
        </li>
      );
    }

    return (
      <li key={tool.id}>
        <Link
          href={`/${tool.slug}`}
          onClick={onClose}
          className="flex items-center gap-2.5 py-1.5 px-2 rounded-xl text-slate-700 hover:text-slate-950 hover:bg-slate-50 transition-all font-semibold text-xs outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:bg-slate-50 group"
        >
          <span className="w-8 h-6 rounded-md flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-150 motion-reduce:transform-none">
            {getToolBrandIcon(tool.id, activeGroup, "w-5 h-5")}
          </span>
          <span className="truncate">{tool.name}</span>
        </Link>
      </li>
    );
  };

  return (
    <motion.div
      id="desktop-tools-mega-menu"
      role="region"
      aria-label="Tools Directory Menu"
      initial={{ opacity: 0, y: 10, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.99 }}
      transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-full left-0 right-0 bg-white border-b border-slate-200/90 shadow-2xl z-50 pointer-events-auto max-h-[calc(100vh-5rem)] overflow-y-auto"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Pane: Category Selector Sidebar (3 cols) */}
          <div className="lg:col-span-3 space-y-2 border-r border-slate-100 pr-4">
            <h3 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest px-2 mb-3">
              Tool Categories
            </h3>
            <div className="space-y-1" role="tablist" aria-label="Tool Categories">
              {utilityGroups.map((group) => {
                const isActive = activeGroup === group;
                const count = getLiveToolsCountForGroup(group);
                const theme = getCategoryTheme(group);

                return (
                  <button
                    key={group}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`panel-${group.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => setActiveGroup(group)}
                    onMouseEnter={() => setActiveGroup(group)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-2xl text-xs font-bold transition-all text-left outline-none border focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      isActive
                        ? theme.active
                        : "border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <span className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0">
                        {getCategoryIcon(group, "w-5 h-5")}
                      </span>
                      <span className="truncate">{group}</span>
                    </div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold shrink-0 ${
                        isActive
                          ? theme.badgeActive
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Pane: Dynamic Active Category View (9 cols) */}
          <div
            id={`panel-${activeGroup.toLowerCase().replace(/\s+/g, "-")}`}
            role="tabpanel"
            className="lg:col-span-9 space-y-6 pl-2"
          >
            {/* Header Banner */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  {activeGroup}
                  <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2.5 py-0.5 rounded-full">
                    {totalGroupToolsCount} Tools Available
                  </span>
                </h4>
                <p className="text-xs text-slate-400 font-medium mt-0.5">
                  Browse curated, fast, and private browser-local tools.
                </p>
              </div>

              <Link
                href={getGroupHubPath(activeGroup)}
                onClick={onClose}
                className="py-2 px-4 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 text-amber-700 text-xs font-extrabold rounded-xl transition-all flex items-center gap-1.5 shadow-xs"
              >
                View all {activeGroup} &rarr;
              </Link>
            </div>

            {/* Subcategories Grid & Featured Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Columns for Subcategories */}
              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {activeSubcategories.slice(0, 4).map((subcat) => {
                  const subTools = getCuratedToolsForSubcategory(activeGroup, subcat, 4);
                  return (
                    <div key={subcat} className="space-y-2">
                      <h5 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider border-b border-slate-100 pb-1">
                        {subcat}
                      </h5>
                      <ul className="space-y-1">
                        {subTools.map(renderToolItem)}
                      </ul>
                    </div>
                  );
                })}
              </div>

              {/* Featured Tool Promo Sidebar Card */}
              {featuredTool && (
                <div className="md:col-span-1 bg-[#08111F] text-white rounded-3xl p-5 flex flex-col justify-between shadow-lg relative overflow-hidden group">
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 bg-gradient-to-br ${getCategoryTheme(activeGroup).gradient} via-transparent to-transparent pointer-events-none`}
                  />
                  <div className="space-y-3 relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <span className="bg-amber-500/20 border border-amber-400/30 text-amber-300 text-[9px] font-black uppercase px-2.5 py-1 rounded-full inline-block">
                        Featured Tool
                      </span>
                      {getFeaturedIllustration(activeGroup)}
                    </div>
                    <h5 className="font-extrabold text-sm leading-snug text-white group-hover:text-amber-300 transition-colors">
                      {featuredTool.name}
                    </h5>
                    <p className="text-xs text-slate-300 font-medium leading-relaxed">
                      {featuredTool.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-700/60 relative z-10">
                    <Link
                      href={`/${featuredTool.slug}`}
                      onClick={onClose}
                      className="w-full py-2.5 px-4 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                    >
                      Open Tool
                      <Icons.ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
