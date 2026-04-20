import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { Rnd } from 'react-rnd';

const AVAILABLE_FIELDS = [
  { id: 'idNo', label: 'ID No.' },
  { id: 'name', label: 'Name' },
  { id: 'fathersName', label: 'Father’s Name' },
  { id: 'dob', label: 'Date of Birth' },
  { id: 'dobCategory', label: 'DOB Category' },
  { id: 'mobile', label: 'Mobile No.' },
  { id: 'games', label: 'Games' },
  { id: 'event', label: 'Event' },
  { id: 'address', label: 'Address' },
  { id: 'aadhaar', label: 'Aadhaar No.' },
  { id: 'photo', label: 'Photo Box' },
];

const TemplateEditor = () => {
  const { template, saveTemplate } = useAppContext();
  
  const [bgImage, setBgImage] = useState(template?.bgImage || null);
  const [fields, setFields] = useState(template?.fields || []);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    if (template) {
      setBgImage(template.bgImage);
      setFields(template.fields);
    }
  }, [template]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBgImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const addField = (fieldMeta) => {
    if (fields.find(f => f.id === fieldMeta.id)) return; // Already added
    
    setFields([...fields, {
      ...fieldMeta,
      x: 50,
      y: 50,
      width: 150,
      height: 30
    }]);
  };

  const removeField = (id) => {
    setFields(fields.filter(f => f.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const updateField = (id, changes) => {
    setFields(fields.map(f => f.id === id ? { ...f, ...changes } : f));
  };

  const handleSave = () => {
    if (!bgImage) {
      alert("Please upload a template image first.");
      return;
    }
    saveTemplate({
      name: 'Default Template',
      bgImage,
      fields
    });
    alert("Template and field mapping saved successfully!");
  };

  const selectedField = fields.find(f => f.id === selectedId);

  return (
    <div>
      <h1 className="page-title">Template Editor</h1>
      
      <div className="editor-container">
        {/* Left Sidebar for Controls */}
        <div className="editor-sidebar">
          <div className="form-group">
            <label className="form-label">Upload Template Image</label>
            <input type="file" accept="image/*" className="form-control" onChange={handleImageUpload} />
          </div>

          <div className="mt-1 mb-2">
            <label className="form-label">Available Fields</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {AVAILABLE_FIELDS.map(f => {
                const isAdded = fields.some(field => field.id === f.id);
                return (
                  <button 
                    key={f.id} 
                    className={`btn ${isAdded ? 'btn-secondary' : 'btn-primary'}`}
                    onClick={() => isAdded ? removeField(f.id) : addField(f)}
                    style={{ width: '100%', justifyContent: 'space-between' }}
                  >
                    {f.label}
                    {isAdded ? ' ✓' : ' +'}
                  </button>
                );
              })}
            </div>
          </div>

          {selectedField && (
            <div className="form-group p-3" style={{ backgroundColor: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '4px' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Selected: {selectedField.label}</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                X: {Math.round(selectedField.x)} | Y: {Math.round(selectedField.y)} <br/>
                W: {Math.round(selectedField.width)} | H: {Math.round(selectedField.height)}
              </p>
            </div>
          )}

          <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={handleSave}>
            Save Setup
          </button>
        </div>

        {/* Right Workspace */}
        <div className="workspace-area">
          {!bgImage ? (
            <div style={{ color: 'var(--text-muted)' }}>Upload an image to start mapping fields.</div>
          ) : (
            <div className="template-box">
              <img src={bgImage} alt="Template" className="template-image" style={{ display: 'block' }} draggable={false} />
              
              {fields.map(f => (
                <Rnd
                  key={f.id}
                  size={{ width: f.width, height: f.height }}
                  position={{ x: f.x, y: f.y }}
                  onDragStart={() => setSelectedId(f.id)}
                  onDragStop={(e, d) => {
                    updateField(f.id, { x: d.x, y: d.y });
                  }}
                  onResizeStart={() => setSelectedId(f.id)}
                  onResizeStop={(e, direction, ref, delta, position) => {
                    updateField(f.id, {
                      width: parseInt(ref.style.width, 10),
                      height: parseInt(ref.style.height, 10),
                      ...position
                    });
                  }}
                  bounds="parent"
                  className={`field-box ${selectedId === f.id ? 'active' : ''}`}
                >
                  <span className="field-label-overlay">{f.label}</span>
                </Rnd>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TemplateEditor;
