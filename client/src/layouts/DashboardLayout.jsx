// DashboardLayout.jsx
import { useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";


export default function DashboardLayout({
  children,
  subtitle,
}) {
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

const { user } = useAuth();
const { language } = useLanguage();
const userName =
  user?.fullName?.split(" ")[0] ||
  user?.name?.split(" ")[0] ||
  "there";

const currentHour = new Date().getHours();

let greeting = language === "ur" ? "صبح بخیر" : "Good Morning";

if (currentHour >= 12 && currentHour < 17) {
  greeting = language === "ur" ? "دوپہر بخیر" : "Good Afternoon";
} else if (currentHour >= 17 && currentHour < 21) {
  greeting = language === "ur" ? "شام بخیر" : "Good Evening";
} else if (currentHour >= 21 || currentHour < 5) {
  greeting = language === "ur" ? "شب بخیر" : "Good Night";
}

const greetingTitle = `${greeting}, ${userName} `;


  // Handle search from header
  const handleSearch = (result) => {
    console.log('Search result selected:', result);
    // You can add navigation logic here
    if (result.path) {
      // Navigate to result path
    }
  };

  return (
    <div className="flora-shell flex min-h-screen w-full bg-[#FEF4F4]">
      <Sidebar 
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        user={user}
      />

      <main className="min-w-0 w-full flex-1 overflow-x-hidden p-3 sm:p-5 lg:p-7">
        <Header
          title={greetingTitle}
          subtitle={subtitle}
          notifOpen={notifOpen}
          setNotifOpen={setNotifOpen}
          profileOpen={profileOpen}
          setProfileOpen={setProfileOpen}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          user={user}
          onSearch={handleSearch}
        />

        {children}
      </main>
    </div>
  );
}