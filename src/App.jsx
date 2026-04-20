import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import GenerateID from './pages/GenerateID';
import TemplateEditor from './pages/TemplateEditor';
import MyRecords from './pages/MyRecords';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<GenerateID />} />
            <Route path="/template-editor" element={<TemplateEditor />} />
            <Route path="/records" element={<MyRecords />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;