"use client";

import { useState } from 'react';
import { ChevronDown, Search, Bell, MessageSquare, Building, MapPin, CheckCircle, Info, AlertTriangle } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const tabs = ['Site', 'Projects', 'BIM', 'Tasks', 'Quality', 'Safety', 'Labor', 'Store', 'Documents', 'Reports'];

export default function Navbar() {
  const { activeModule, setActiveModule, sites, activeSiteId, setActiveSiteId, notifications, markNotificationsAsRead } = useAppContext();
  const { currentUser, logout } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <nav className="h-16 border-b border-white/5 bg-[#0a0a0a] flex items-center justify-between px-4 z-20 relative">
      {/* Left: Branding & Site Selector */}
      <div className="flex items-center gap-6">
        <div 
          className="flex items-center gap-3 cursor-pointer" 
          onClick={() => setActiveModule('BIM')}
        >
          <div className="w-10 h-10 rounded bg-accent/20 flex items-center justify-center border border-accent/40 text-accent">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight tracking-wide">BuildCore</h1>
            <p className="text-[10px] text-gray-400">Construction ERP + BIM</p>
          </div>
        </div>
        <div className="flex items-center bg-surface px-3 py-1.5 rounded-md border border-white/5 cursor-pointer hover:bg-surface/80 transition-colors max-w-[300px]">
          <MapPin size={14} className="text-accent mr-2 shrink-0" />
          <select 
            value={activeSiteId}
            onChange={(e) => setActiveSiteId(e.target.value)}
            className="bg-transparent text-xs text-white font-medium focus:outline-none appearance-none pr-4 cursor-pointer truncate"
          >
            {sites.map(site => (
              <option key={site.id} value={site.id} className="bg-surface text-white">
                {site.name} - {site.location}
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="text-gray-400 shrink-0" />
        </div>
      </div>

      {/* Center: Navigation Tabs */}
      <div className="hidden lg:flex items-center h-full gap-8">
        {tabs.map((tab) => {
          const isActive = tab === activeModule;
          return (
            <div 
              key={tab} 
              onClick={() => setActiveModule(tab)}
              className={`h-full flex items-center border-b-2 px-1 cursor-pointer transition-colors relative ${
                isActive ? 'border-transparent text-accent' : 'border-transparent text-gray-300 hover:text-white'
              }`}
            >
              <span className="text-sm font-medium">{tab}</span>
              {isActive && (
                <motion.div 
                  layoutId="navbar-indicator"
                  className="absolute bottom-[-2px] left-0 right-0 h-[2px] bg-accent"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Right: Actions & Profile */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-gray-400 relative">
          <button className="hover:text-white transition-colors"><Search size={20} /></button>
          
          <button 
            className="hover:text-white transition-colors relative"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-red-500 rounded-full text-[9px] text-white font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          
          <AnimatePresence>
            {showNotifications && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-8 right-8 w-80 bg-surface border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
              >
                <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                  <h3 className="text-white font-semibold text-sm">Notifications</h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markNotificationsAsRead}
                      className="text-xs text-accent hover:text-accent/80 transition-colors"
                    >
                      Mark all as read
                    </button>
                  )}
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-sm text-gray-500">No notifications</div>
                  ) : (
                    notifications.map(notif => (
                      <div key={notif.id} className={`p-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors ${!notif.isRead ? 'bg-white/[0.03]' : ''}`}>
                        <div className="flex gap-3 items-start">
                          <div className={`mt-0.5 ${notif.type === 'info' ? 'text-blue-400' : notif.type === 'success' ? 'text-accent' : 'text-red-400'}`}>
                            {notif.type === 'info' ? <Info size={16} /> : notif.type === 'success' ? <CheckCircle size={16} /> : <AlertTriangle size={16} />}
                          </div>
                          <div>
                            <p className="text-sm text-gray-200">{notif.message}</p>
                            <p className="text-[10px] text-gray-500 mt-1">{new Date(notif.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button 
            className="hover:text-white transition-colors relative"
            onClick={() => setShowMessages(!showMessages)}
          >
            <MessageSquare size={20} />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent rounded-full text-[9px] text-black font-bold flex items-center justify-center">2</span>
          </button>
          
          <AnimatePresence>
            {showMessages && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-8 right-8 w-80 bg-surface border border-white/10 rounded-xl shadow-2xl overflow-hidden z-50"
              >
                <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                  <h3 className="text-white font-semibold text-sm">Messages</h3>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  <div className="p-4 border-b border-white/5 hover:bg-white/[0.02] transition-colors cursor-pointer bg-white/[0.03]">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-sm text-white">Rahul (Foreman)</span>
                      <span className="text-[10px] text-gray-500">10m ago</span>
                    </div>
                    <p className="text-xs text-gray-400">Can we get the scaffolders to Level 3 by noon?</p>
                  </div>
                  <div className="p-4 hover:bg-white/[0.02] transition-colors cursor-pointer bg-white/[0.03]">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-sm text-white">Vendor - Steel</span>
                      <span className="text-[10px] text-gray-500">1h ago</span>
                    </div>
                    <p className="text-xs text-gray-400">The TMT bars dispatch is delayed by 2 hours.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div onClick={logout} className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" title="Click to logout">
          <div className="w-9 h-9 rounded-full bg-surface border border-white/10 overflow-hidden relative">
            {/* Fallback to initials if no image */}
            <div className="w-full h-full flex items-center justify-center bg-blue-500/20 text-blue-400 font-bold">
              {currentUser?.name?.substring(0,2).toUpperCase() || 'U'}
            </div>
          </div>
          <div className="text-left hidden md:block">
            <p className="text-sm font-medium text-gray-200">{currentUser?.name || 'User'}</p>
            <p className="text-[10px] text-gray-500">{currentUser?.role || 'Guest'}</p>
          </div>
          <ChevronDown size={14} className="text-gray-500" />
        </div>
      </div>
    </nav>
  );
}
