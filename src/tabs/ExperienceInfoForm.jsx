// src/components/tabs/ExperienceInfoForm.jsx
import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

const ExperienceInfoForm = ({ formData, setFormData }) => {
  const [exp, setExp] = useState({ role: "", company: "", years: "" });

  const addExperience = () => {
    setFormData(prev => ({ ...prev, experience: [...prev.experience, exp] }));
    setExp({ role: "", company: "", years: "" });
  };

  return (
    <div className="p-fluid">
      <h3>Experience</h3>
      <div className="field">
        <label>Role</label>
        <InputText value={exp.role} onChange={(e) => setExp({ ...exp, role: e.target.value })} />
      </div>
      <div className="field">
        <label>Company</label>
        <InputText value={exp.company} onChange={(e) => setExp({ ...exp, company: e.target.value })} />
      </div>
      <div className="field">
        <label>Years</label>
        <InputText value={exp.years} onChange={(e) => setExp({ ...exp, years: e.target.value })} />
      </div>
      <Button label="Add" onClick={addExperience} className="mt-2" />

      <h4 className="mt-3">Work History</h4>
      <ul>
        {formData.experience.map((e, i) => (
          <li key={i}>{e.role} - {e.company} ({e.years})</li>
        ))}
      </ul>
    </div>
  );
};

export default ExperienceInfoForm;
