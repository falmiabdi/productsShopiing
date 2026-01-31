import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  LayoutDashboard,
  TrendingUp,
  Building2,
  MessageSquare,
  User,
  LogOut,
  Settings,
  Shield,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { base44 } from "@/api/base44Client";

const navigationItems = [
  {
    title: "Dashboard",
    url: createPageUrl("Dashboard"),
    icon: LayoutDashboard,
  },
  {
    title: "Investments",
    url: createPageUrl("Investments"),
    icon: Building2,
  },
  {
    title: "Stock Trading",
    url: createPageUrl("Trading"),
    icon: TrendingUp,
  },
  {
    title: "Messages",
    url: createPageUrl("Messages"),
    icon: MessageSquare,
  },
  {
    title: "Settings",
    url: createPageUrl("Settings"),
    icon: Settings,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [user, setUser] = React.useState(null);
  const [kycStatus, setKycStatus] = React.useState(null);

  React.useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await base44.auth.me();
      setUser(currentUser);

      const kycRecords = await base44.entities.KYC.filter({
        investor_email: currentUser.email,
      });
      if (kycRecords.length > 0) {
        setKycStatus(kycRecords[0].status);
      }
    } catch (error) {
      console.error("Error loading user:", error);
    }
  };

  const handleLogout = async () => {
    await base44.auth.logout();
  };

  return (
    <SidebarProvider>
      <style>{`
        :root {
          --primary-blue: #3b82f6;
          --light-blue: #60a5fa;
          --sky-blue: #38bdf8;
          --cyan: #22d3ee;
          --indigo: #6366f1;
          --purple: #8b5cf6;
          --warm-white: #FAFAF9;
          --warm-gray-50: #F9FAFB;
          --warm-gray-100: #F3F4F6;
          --warm-gray-200: #E5E7EB;
          --warm-gray-300: #D1D5DB;
          --warm-gray-400: #9CA3AF;
          --warm-gray-500: #6B7280;
          --warm-gray-600: #4B5563;
          --warm-gray-700: #374151;
          --warm-gray-800: #1F2937;
          --warm-gray-900: #111827;
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 10px var(--primary-blue), 0 0 20px var(--primary-blue), 0 0 30px var(--primary-blue);
          }
          50% {
            box-shadow: 0 0 20px var(--sky-blue), 0 0 30px var(--sky-blue), 0 0 40px var(--sky-blue);
          }
        }

        .glow-effect {
          animation: glow 3s ease-in-out infinite;
        }

        @keyframes slideIn {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .slide-in {
          animation: slideIn 0.3s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .fade-in {
          animation: fadeIn 0.5s ease-in;
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .pulse-animation {
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        .shimmer {
          background: linear-gradient(90deg, 
            var(--primary-blue) 0%, 
            var(--light-blue) 25%, 
            var(--sky-blue) 50%, 
            var(--cyan) 75%, 
            var(--primary-blue) 100%);
          background-size: 2000px 100%;
          animation: shimmer 3s linear infinite;
        }
      `}</style>
      <div
        className="min-h-screen flex w-full"
        style={{ backgroundColor: "var(--warm-white)" }}
      >
        <Sidebar
          className="border-r"
          style={{ borderColor: "var(--warm-gray-100)" }}
        >
          <SidebarHeader
            className="border-b p-4"
            style={{ borderColor: "var(--warm-gray-100)" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="relative w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden glow-effect"
                style={{
                  background:
                    "linear-gradient(135deg, var(--primary-blue) 0%, var(--sky-blue) 50%, var(--purple) 100%)",
                }}
              >
                <Building2 className="w-5 h-5 text-white relative z-10" />
              </div>
              <div>
                <h2
                  className="font-bold text-base"
                  style={{ color: "var(--warm-gray-900)" }}
                >
                  Diaspora Invest
                </h2>
                <p
                  className="text-xs"
                  style={{ color: "var(--warm-gray-600)" }}
                >
                  Ethiopian Platform
                </p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="p-2">
            <SidebarGroup>
              <SidebarGroupLabel
                className="text-xs font-medium uppercase tracking-wider px-2 py-2"
                style={{ color: "var(--warm-gray-500)" }}
              >
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        className={`transition-all duration-200 rounded-lg mb-1 ${
                          location.pathname === item.url ? "text-white" : ""
                        }`}
                        style={
                          location.pathname === item.url
                            ? {
                                background:
                                  "linear-gradient(135deg, var(--primary-blue) 0%, var(--sky-blue) 100%)",
                              }
                            : {}
                        }
                      >
                        <Link
                          to={item.url}
                          className="flex items-center gap-3 px-3 py-2"
                        >
                          <item.icon className="w-4 h-4" />
                          <span className="font-medium">{item.title}</span>
                          {item.title === "Settings" &&
                            kycStatus === "Verified" && (
                              <Badge
                                className="ml-auto text-xs px-1.5 py-0.5 glow-effect"
                                style={{
                                  background: "var(--primary-blue)",
                                  color: "white",
                                  border: "none",
                                }}
                              >
                                <Shield className="w-3 h-3" />
                              </Badge>
                            )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {kycStatus && (
              <SidebarGroup>
                <SidebarGroupLabel
                  className="text-xs font-medium uppercase tracking-wider px-2 py-2"
                  style={{ color: "var(--warm-gray-500)" }}
                >
                  Verification Status
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <div className="px-3 py-2">
                    <Badge
                      className={`flex items-center gap-2 w-full justify-center ${
                        kycStatus === "Verified" ? "glow-effect" : ""
                      }`}
                      style={{
                        backgroundColor:
                          kycStatus === "Verified" ? "#DBEAFE" : "#FEF3C7",
                        color:
                          kycStatus === "Verified"
                            ? "var(--primary-blue)"
                            : "#F59E0B",
                        border: "none",
                      }}
                    >
                      <Shield className="w-4 h-4" />
                      KYC: {kycStatus}
                    </Badge>
                  </div>
                </SidebarGroupContent>
              </SidebarGroup>
            )}
          </SidebarContent>

          <SidebarFooter
            className="border-t p-4"
            style={{ borderColor: "var(--warm-gray-100)" }}
          >
            {user && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ background: "var(--primary-blue)" }}
                  >
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="font-medium text-sm truncate"
                      style={{ color: "var(--warm-gray-900)" }}
                    >
                      {user.full_name || user.email}
                    </p>
                    <p
                      className="text-xs truncate"
                      style={{ color: "var(--warm-gray-500)" }}
                    >
                      {user.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:opacity-80"
                  style={{
                    color: "#EF4444",
                    backgroundColor: "var(--warm-gray-50)",
                  }}
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header
            className="bg-white border-b px-6 py-4 md:hidden"
            style={{ borderColor: "var(--warm-gray-100)" }}
          >
            <div className="flex items-center gap-4">
              <SidebarTrigger
                className="p-2 rounded-lg transition-colors"
                style={{ backgroundColor: "var(--warm-gray-50)" }}
              />
              <h1
                className="text-xl font-semibold"
                style={{ color: "var(--warm-gray-900)" }}
              >
                Diaspora Invest
              </h1>
            </div>
          </header>

          <div className="flex-1 overflow-auto">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
}
