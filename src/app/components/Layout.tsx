import { Outlet, Link, useLocation } from "react-router";
import { Monitor, Smartphone, Info } from "lucide-react";
import { useState } from "react";
import { ExportGuide } from "./ExportGuide";

export function Layout() {
  const location = useLocation();
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop");
  const [showGuide, setShowGuide] = useState(false);

  const templates = [
    { name: "Campus Ambassador", path: "/campus-ambassador" },
    { name: "Techies/Participants", path: "/techies" },
    { name: "Faculty", path: "/faculty" },
    { name: "Sponsors", path: "/sponsors" },
    { name: "General Announcement", path: "/general" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-700 via-blue-600 to-blue-500 bg-clip-text text-transparent">
                TechFest Email Templates
              </h1>
              <p className="text-slate-600 mt-1">Professional responsive email templates for university TechFest</p>
            </div>
            <button
              onClick={() => setShowGuide(!showGuide)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Info className="w-4 h-4" />
              {showGuide ? "Hide Guide" : "Export Guide"}
            </button>
          </div>
        </div>
      </header>

      {/* Export Guide */}
      {showGuide && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <ExportGuide />
        </div>
      )}

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-2 overflow-x-auto py-3">
            {templates.map((template) => (
              <Link
                key={template.path}
                to={template.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  location.pathname === template.path || (location.pathname === "/" && template.path === "/campus-ambassador")
                    ? "bg-gradient-to-r from-amber-600 to-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {template.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* View Mode Toggle */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 bg-white rounded-lg p-1 w-fit shadow-sm">
          <button
            onClick={() => setViewMode("desktop")}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === "desktop"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Monitor className="w-4 h-4" />
            Desktop
          </button>
          <button
            onClick={() => setViewMode("mobile")}
            className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === "mobile"
                ? "bg-blue-600 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            <Smartphone className="w-4 h-4" />
            Mobile
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 pb-12">
        <div className="flex justify-center">
          <div
            className="bg-white rounded-lg shadow-xl overflow-hidden"
            style={{
              width: viewMode === "desktop" ? "700px" : "375px",
              transition: "width 0.3s ease",
            }}
          >
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}