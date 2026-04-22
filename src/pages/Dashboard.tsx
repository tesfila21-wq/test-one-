import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar.tsx';
import Overview from './dashboard/Overview.tsx';
import EventsManager from './dashboard/EventsManager.tsx';
import EventBrowser from './dashboard/EventBrowser.tsx';
import MyApplications from './dashboard/MyApplications.tsx';
import ApplicationReview from './dashboard/ApplicationReview.tsx';
import AnnouncementManager from './dashboard/AnnouncementManager.tsx';

const Dashboard: React.FC = () => {
  return (
    <div className="flex -m-4 md:-m-8">
      <Sidebar />
      <div className="flex-1 p-4 md:p-8 h-[calc(100vh-4rem)] overflow-y-auto">
        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/events" element={<EventsManager />} />
          <Route path="/applications" element={<ApplicationReview />} />
          <Route path="/announcements" element={<AnnouncementManager />} />
          <Route path="/browse" element={<EventBrowser />} />
          <Route path="/my-apps" element={<MyApplications />} />
          <Route path="/updates" element={<div className="p-8"><h2 className="text-2xl font-bold">Latest Updates</h2><p className="text-slate-500 mt-2">See all announcements here. Check the home page for a preview!</p></div>} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
