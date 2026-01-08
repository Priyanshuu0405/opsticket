import React from 'react';
import { Bell, HelpCircle, User } from 'lucide-react';

const Header = () => {
  return (
    <div className="header">
      <div className="header-title">Dashboard</div>
      <div className="header-actions">
        <Bell size={20} />
        <HelpCircle size={20} />
        <div className="user-profile">
          <User size={18} />
          <span>Hi, Patel</span>
          <img src="https://via.placeholder.com/30" alt="Avatar" style={{ borderRadius: '50%' }} />
        </div>
      </div>
    </div>
  );
};

export default Header;
