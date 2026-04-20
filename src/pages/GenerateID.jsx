import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { formatAadhaar, formatDOB, getDOBCategory } from '../utils/formatters';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

const STATES = [
  "ANDHRA PRADESH", "ARUNACHAL PRADESH", "ASSAM", "BIHAR", "CHHATTISGARH", "GOA", "GUJARAT", "HARYANA", "HIMACHAL PRADESH", "JHARKHAND", "KARNATAKA", "KERALA", "MADHYA PRADESH", "MAHARASHTRA", "MANIPUR", "MEGHALAYA", "MIZORAM", "NAGALAND", "ODISHA", "PUNJAB", "RAJASTHAN", "SIKKIM", "TAMIL NADU", "TELANGANA", "TRIPURA", "UTTAR PRADESH", "UTTARAKHAND", "WEST BENGAL",
  "ANDAMAN AND NICOBAR ISLANDS", "CHANDIGARH", "DADRA AND NAGAR HAVELI AND DAMAN AND DIU", "DELHI", "JAMMU AND KASHMIR", "LADAKH", "LAKSHADWEEP", "PUDUCHERRY"
];

const MAIN_GAMES = ["ATHLETICS", "FOOTBALL", "KABADDI", "BASKETBALL", "VOLLEYBALL", "KHO-KHO", "BADMINTON", "BOXING", "KARATE", "TAEKWONDO", "HAND BALL"];
const ATHLETICS_EVENTS = ["100M", "200M", "400M", "800M", "1.5 KM", "1.6 KM", "3 KM", "5 KM", "10 KM", "21 KM", "HIGH JUMP", "LONG JUMP", "SHOT PUT", "DISCUS THROW", "JAVELIN THROW"];

const GenerateID = () => {
  const { template, addRecord } = useAppContext();
  const cardRef = useRef(null);

  const [formData, setFormData] = useState({
    idMonth: '04',
    idYear: '2026',
    idDigit: '',
    name: '',
    fathersName: '',
    dob: '',
    mobile: '+91 ',
    mainGame: '',
    athleticsEvent: '',
    event: '',
    address: '',
    aadhaar: '',
    photo: null,
  });

  const [dobCategory, setDobCategory] = useState('');

  // Handle inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'idDigit') {
      if (value.length > 3) return;
    }
    
    if (name === 'dob') {
      const formatted = formatDOB(value);
      setFormData(prev => ({ ...prev, [name]: formatted }));
      if (formatted.length === 10) {
        setDobCategory(getDOBCategory(formatted));
      } else {
        setDobCategory('');
      }
      return;
    }
    
    if (name === 'aadhaar') {
      setFormData(prev => ({ ...prev, [name]: formatAadhaar(value) }));
      return;
    }
    
    if (name === 'mobile') {
      // Ensure +91 prefix
      if (!value.startsWith('+91 ')) return;
    }
    
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const finalIdNo = formData.idDigit ? `IGSFI/NT/${formData.idMonth}/${formData.idYear}/${formData.idDigit}` : '';
  const finalGames = formData.mainGame === 'ATHLETICS' && formData.athleticsEvent 
    ? `ATHLETICS (${formData.athleticsEvent})` 
    : formData.mainGame;

  const handleSaveRecord = () => {
    addRecord({
      id: Date.now().toString(),
      idNo: finalIdNo,
      name: formData.name,
      fathersName: formData.fathersName,
      dob: formData.dob,
      dobCategory: dobCategory,
      mobile: formData.mobile,
      mainGame: formData.mainGame,
      athleticsEvent: formData.athleticsEvent,
      finalGames,
      event: formData.event,
      address: formData.address,
      aadhaar: formData.aadhaar,
      photo: formData.photo,
      createdAt: new Date().toISOString()
    });
    alert("Record saved locally!");
  };

  const handleExportPNG = async () => {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { useCORS: true, scale: 2 });
    const url = canvas.toDataURL("image/png");
    const link = document.createElement('a');
    link.download = `${formData.name || 'idcard'}.png`;
    link.href = url;
    link.click();
  };

  const handleExportPDF = async () => {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { useCORS: true, scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    // Standard ID card size: 3.375 x 2.125 inches. Let's match aspect ratio of canvas
    const pdf = new jsPDF({
      orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
      unit: 'px',
      format: [canvas.width, canvas.height]
    });
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
    pdf.save(`${formData.name || 'idcard'}.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  if (!template) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>No Template Found</h2>
        <p>Please go to the Template Editor and save a layout first.</p>
      </div>
    );
  }

  // Render text for specific mapped fields based on form data
  const renderFieldContent = (fieldId) => {
    switch (fieldId) {
      case 'idNo': return finalIdNo.toUpperCase();
      case 'name': return formData.name.toUpperCase();
      case 'fathersName': return formData.fathersName.toUpperCase();
      case 'dob': return formData.dob;
      case 'dobCategory': return dobCategory;
      case 'mobile': return formData.mobile;
      case 'games': return finalGames;
      case 'event': return formData.event.toUpperCase();
      case 'address': return formData.address.toUpperCase();
      case 'aadhaar': return formData.aadhaar;
      default: return '';
    }
  };

  return (
    <div>
      <h1 className="page-title">Generate ID</h1>
      
      <div className="generate-layout">
        {/* Form Section */}
        <div className="form-section">
          <div className="grid-2">
            {/* ID Number builder */}
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">ID No.</label>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span>IGSFI/NT/</span>
                <input type="text" name="idMonth" value={formData.idMonth} onChange={handleChange} className="form-control" style={{ width: '60px' }} maxLength={2} />
                <span>/</span>
                <input type="text" name="idYear" value={formData.idYear} onChange={handleChange} className="form-control" style={{ width: '80px' }} maxLength={4} />
                <span>/</span>
                <input type="text" name="idDigit" value={formData.idDigit} onChange={handleChange} className="form-control" style={{ width: '80px' }} placeholder="000" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group">
              <label className="form-label">Father's Name</label>
              <input type="text" name="fathersName" value={formData.fathersName} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group">
              <label className="form-label">Date of Birth</label>
              <input type="text" name="dob" value={formData.dob} onChange={handleChange} className="form-control" placeholder="DD/MM/YYYY" maxLength={10} />
            </div>

            <div className="form-group">
              <label className="form-label">DOB Category (Auto)</label>
              <input type="text" value={dobCategory} className="form-control" disabled />
            </div>

            <div className="form-group">
              <label className="form-label">Mobile No.</label>
              <input type="text" name="mobile" value={formData.mobile} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group">
              <label className="form-label">Aadhaar No.</label>
              <input type="text" name="aadhaar" value={formData.aadhaar} onChange={handleChange} className="form-control" placeholder="XXXX-XXXX-XXXX" maxLength={14} />
            </div>

            <div className="form-group">
              <label className="form-label">Main Game</label>
              <select name="mainGame" value={formData.mainGame} onChange={handleChange} className="form-control">
                <option value="">Select Game</option>
                {MAIN_GAMES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            {formData.mainGame === 'ATHLETICS' && (
              <div className="form-group">
                <label className="form-label">Athletics Event</label>
                <select name="athleticsEvent" value={formData.athleticsEvent} onChange={handleChange} className="form-control">
                  <option value="">Select Event</option>
                  {ATHLETICS_EVENTS.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Event</label>
              <input type="text" name="event" value={formData.event} onChange={handleChange} className="form-control" />
            </div>

            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Address (State/UT)</label>
              <select name="address" value={formData.address} onChange={handleChange} className="form-control">
                <option value="">Select State / UT</option>
                {STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label">Passport Photo</label>
              <input type="file" accept="image/*" onChange={handlePhotoUpload} className="form-control" />
            </div>
          </div>
          
          <button className="btn btn-primary mt-1" onClick={handleSaveRecord} style={{ width: '100%' }}>
            Save Record
          </button>
        </div>

        {/* Live Preview Section */}
        <div className="preview-section">
          <div className="action-buttons mb-1">
            <button className="btn btn-secondary" onClick={handleExportPNG}>Download PNG</button>
            <button className="btn btn-secondary" onClick={handleExportPDF}>Download PDF</button>
            <button className="btn btn-secondary" onClick={handlePrint}>Print</button>
          </div>
          
          <div style={{ overflow: 'auto' }}>
            <div ref={cardRef} className="id-card-preview" style={{ width: 'fit-content' }}>
              <img src={template.bgImage} alt="ID Card Background" style={{ display: 'block' }} />
              
              {template.fields.map(f => {
                // Determine text size from the height. We don't auto-shrink. We let it wrap if needed, but font size stays fixed.
                const fontSize = Math.max(12, Math.floor(f.height * 0.6)); // Just a base sizing heuristic

                if (f.id === 'photo') {
                  if (formData.photo) {
                    return (
                      <img 
                        key={f.id}
                        src={formData.photo} 
                        alt="Candidate"
                        className="id-card-photo"
                        style={{
                          left: f.x, top: f.y, width: f.width, height: f.height
                        }}
                      />
                    );
                  }
                  return null;
                }

                return (
                  <div 
                    key={f.id}
                    className="id-card-field"
                    style={{
                      left: f.x, top: f.y, width: f.width, height: f.height,
                      fontSize: `${fontSize}px`,
                      lineHeight: `${fontSize * 1.2}px`
                    }}
                  >
                    {renderFieldContent(f.id)}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .id-card-preview, .id-card-preview * {
            visibility: visible;
          }
          .id-card-preview {
            position: absolute;
            left: 0;
            top: 0;
            box-shadow: none;
            page-break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
};

export default GenerateID;
