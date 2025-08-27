// src/components/ProfileTabs.jsx
import React, { useState } from 'react';
import { TabView, TabPanel } from 'primereact/tabview';
import PersonalInfoForm from './tabs/PersonalInfoForm';
import EducationInfoForm from './tabs/EducationInfoForm';
// import ProfessionInfoForm from './tabs/ProfessionInfoForm';
import ExperienceInfoForm from './tabs/ExperienceInfoForm';

const ProfileTabs = () => {
  // Global state (you could also use Redux/Zustand/Context if needed)
  const [formData, setFormData] = useState({
    personal: {},
    education: [],
    profession: {},
    experience: []
  });

  return (
    <div className="card">
      <TabView>
        <TabPanel header="Personal Info">
          <PersonalInfoForm formData={formData} setFormData={setFormData} />
        </TabPanel>
        <TabPanel header="Education">
          <EducationInfoForm formData={formData} setFormData={setFormData} />
        </TabPanel>
        <TabPanel header="Profession">
          {/* <ProfessionInfoForm formData={formData} setFormData={setFormData} /> */}
        </TabPanel>
        <TabPanel header="Experience">
          <ExperienceInfoForm formData={formData} setFormData={setFormData} />
        </TabPanel>
      </TabView>
    </div>
  );
};

export default ProfileTabs;
