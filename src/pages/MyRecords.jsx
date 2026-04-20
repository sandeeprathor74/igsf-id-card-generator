import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';

const MyRecords = () => {
  const { records, deleteRecord } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRecords = records.filter(r => 
    (r.idNo && r.idNo.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (r.name && r.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (r.mobile && r.mobile.includes(searchTerm))
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 className="page-title" style={{ marginBottom: 0 }}>My Records</h1>
        <input 
          type="text" 
          placeholder="Search by ID, Name or Mobile..." 
          className="form-control" 
          style={{ width: '300px' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID No.</th>
              <th>Name</th>
              <th>DOB Category</th>
              <th>Mobile</th>
              <th>Game</th>
              <th>Date Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center" style={{ padding: '2rem' }}>No records found.</td>
              </tr>
            ) : (
              filteredRecords.map(record => (
                <tr key={record.id}>
                  <td>{record.idNo}</td>
                  <td>{record.name}</td>
                  <td>{record.dobCategory}</td>
                  <td>{record.mobile}</td>
                  <td>{record.finalGames}</td>
                  <td>{new Date(record.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn btn-danger" style={{ padding: '0.5rem 1rem' }} onClick={() => {
                        if (window.confirm('Are you sure you want to delete this record?')) {
                          deleteRecord(record.id);
                        }
                      }}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyRecords;
