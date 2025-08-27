// src/components/tabs/EducationInfoForm.jsx
import React, { useState } from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

const EducationInfoForm = ({ formData, setFormData }) => {
  const [edu, setEdu] = useState({ degree: "", year: "", university: "" });

  const addEducation = () => {
    setFormData(prev => ({ ...prev, education: [...prev.education, edu] }));
    setEdu({ degree: "", year: "", university: "" });
  };

  return (
    <div className="p-fluid">
      <h3>Education</h3>
      <div className="field">
        <label>Degree</label>
        <InputText value={edu.degree} onChange={(e) => setEdu({ ...edu, degree: e.target.value })} />
      </div>
      <div className="field">
        <label>Year</label>
        <InputText value={edu.year} onChange={(e) => setEdu({ ...edu, year: e.target.value })} />
      </div>
      <div className="field">
        <label>University</label>
        <InputText value={edu.university} onChange={(e) => setEdu({ ...edu, university: e.target.value })} />
      </div>
      <Button label="Add" onClick={addEducation} className="mt-2" />

      <h4 className="mt-3">Added Education</h4>
      <ul>
        {formData.education.map((e, i) => (
          <li key={i}>{e.degree} ({e.year}) - {e.university}</li>
        ))}
      </ul>
    </div>
  );
};

export default EducationInfoForm;
