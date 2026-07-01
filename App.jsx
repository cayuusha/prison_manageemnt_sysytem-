import React from 'react';
import { NavLink, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { ClipboardList, FileBarChart, Home, Info, LayoutDashboard, LogOut, PlusCircle, Shield } from 'lucide-react';
import { useState } from 'react';
import HomePage from './pages/HomePage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import ListPage from './pages/ListPage.jsx';
import AddPage from './pages/AddPage.jsx';
import UpdatePage from './pages/UpdatePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ReportPage from './pages/ReportPage.jsx';
import OverviewPage from './pages/OverviewPage.jsx';

const navItems = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/overview', label: 'Overview', icon: LayoutDashboard },
  { to: '/prisoners', label: 'List', icon: ClipboardList },
  { to: '/add', label: 'Add', icon: PlusCircle },
  { to: '/reports', label: 'Report', icon: FileBarChart },
  { to: '/about', label: 'About', icon: Info }
];

function App() {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);

  function handleLogin() {
    setLoggedIn(true);
    navigate('/overview');
  }

  function handleLogout() {
    setLoggedIn(false);
    navigate('/login');
  }

  if (!loggedIn) {
    return (
      <main className="grid min-h-screen items-center justify-items-center bg-[#eef2ef] p-6">
        <Routes>
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </main>
    );
  }

  return (
    <div className="grid min-h-screen grid-cols-[250px_1fr] max-[820px]:grid-cols-1">
      <aside className="bg-[#14231d] p-[22px] text-[#f6fbf8]">
        <button className="flex w-full cursor-pointer items-center gap-3 border-0 bg-transparent pb-[26px] text-left text-inherit" onClick={() => navigate('/overview')} type="button">
          <span className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-lg bg-[#d6f15d] text-[#14231d]"><Shield size={24} /></span>
          <span>
            <strong className="block">PrisonMS</strong>
            <small className="mt-0.5 block text-[#aac2b8]">Secure Records</small>
          </span>
        </button>

        <nav className="grid gap-2 max-[820px]:grid-cols-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-3 py-[11px] text-[#dce7e1] ${isActive ? 'bg-[#284138] text-white' : 'hover:bg-[#284138] hover:text-white'}`
                }
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <button className="mt-[22px] flex min-h-[42px] w-full cursor-pointer items-center gap-2.5 rounded-lg border border-[#45665a] bg-transparent px-3 text-[#dce7e1] hover:bg-[#284138] hover:text-white" type="button" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      <main className="p-[34px] max-[820px]:p-[22px]">
        <Routes>
          <Route path="/" element={<Navigate to="/overview" replace />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/login" element={<Navigate to="/overview" replace />} />
          <Route path="/prisoners" element={<ListPage />} />
          <Route path="/add" element={<AddPage />} />
          <Route path="/update/:id" element={<UpdatePage />} />
          <Route path="/reports" element={<ReportPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
