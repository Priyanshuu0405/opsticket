import React from 'react';
import { LayoutDashboard, Ticket, MessageSquare, Settings, ChevronRight, PieChart, Users, Menu } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="logo">
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#4CAF50' }}></div>
        WXYZ
      </div>

      <ul className="nav-links">
        <li className="nav-item active">
          <LayoutDashboard size={20} />
          Dashboard
        </li>
        <li className="nav-item">
          <Ticket size={20} />
          Tickets
        </li>
        <div className="sub-menu">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '5px 0' }}><Menu size={14}/> Open</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '5px 0' }}><Menu size={14}/> Active</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '5px 0' }}><Menu size={14}/> Closed</div>
        </div>
        <li className="nav-item">
          <MessageSquare size={20} />
          Customer Chat
        </li>
        <li className="nav-item">
          <Settings size={20} />
          Settings
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
