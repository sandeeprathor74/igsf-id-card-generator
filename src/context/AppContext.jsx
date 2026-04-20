import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  // LocalStorage state for Template
  const [template, setTemplate] = useState(() => {
    const saved = localStorage.getItem('igsf_template');
    return saved ? JSON.parse(saved) : null;
  });

  // LocalStorage state for Records
  const [records, setRecords] = useState(() => {
    const saved = localStorage.getItem('igsf_records');
    return saved ? JSON.parse(saved) : [];
  });

  // Effect to sync template to localStorage
  useEffect(() => {
    if (template) {
      localStorage.setItem('igsf_template', JSON.stringify(template));
    } else {
      localStorage.removeItem('igsf_template');
    }
  }, [template]);

  // Effect to sync records to localStorage
  useEffect(() => {
    localStorage.setItem('igsf_records', JSON.stringify(records));
  }, [records]);

  const saveTemplate = (templateData) => {
    setTemplate({
      ...templateData,
      createdAt: new Date().toISOString()
    });
  };

  const addRecord = (record) => {
    setRecords(prev => [record, ...prev]);
  };

  const deleteRecord = (id) => {
    setRecords(prev => prev.filter(r => r.id !== id));
  };

  const updateRecord = (id, updatedRecord) => {
    setRecords(prev => prev.map(r => r.id === id ? updatedRecord : r));
  };

  return (
    <AppContext.Provider value={{ template, saveTemplate, records, addRecord, deleteRecord, updateRecord }}>
      {children}
    </AppContext.Provider>
  );
};
