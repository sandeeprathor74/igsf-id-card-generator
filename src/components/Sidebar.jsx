import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutTemplate, IdCard, Users } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        IGSF ID Generator
      </div>
      <nav>
        <NavLink to="/" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          <IdCard size={20} /> Generate ID
        </NavLink>
        <NavLink to="/template-editor" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          <LayoutTemplate size={20} /> Template Editor
        </NavLink>
        <NavLink to="/records" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          <Users size={20} /> My Records
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
