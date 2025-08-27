// src/components/tabs/PersonalInfoForm.jsx
import React from 'react';
import { InputText } from 'primereact/inputtext';
import { Button } from 'primereact/button';

const PersonalInfoForm = ({ formData, setFormData }) => {
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, personal: { ...prev.personal, [field]: value } }));
  };

  const handleSubmit = () => {
    console.log("Personal Info Saved:", formData.personal);
  };

  return (
    <div className="p-fluid">
      <h3>Personal Information</h3>
      <div className="field">
        <label htmlFor="name">Name</label>
        <InputText id="name" value={formData.personal.name || ""} onChange={(e) => handleChange("name", e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <InputText id="email" value={formData.personal.email || ""} onChange={(e) => handleChange("email", e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone</label>
        <InputText id="phone" value={formData.personal.phone || ""} onChange={(e) => handleChange("phone", e.target.value)} />
      </div>
      <Button label="Save" onClick={handleSubmit} className="mt-2" />
    </div>
  );
};

export default PersonalInfoForm;
