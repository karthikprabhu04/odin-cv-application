import { useState } from "react";
import { usePDF } from "react-to-pdf";
import { General } from "./general"

export function CVForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    school: '',
    studyTitle: '',
    studyDate: '',
    company: '',
    position: '',
    responsibilities: '',
    startDate: '',
    endDate: '',
  });

  function handleChange(field, value) {
    setFormData(prev => ({...prev, [field]: value}));
  }

  const { toPDF, targetRef } = usePDF({ 
    filename: "cv.pdf",
  });
  
  return (
    <>
      <div style={{display: 'flex', gap: '50px'}}>
        <div ref={targetRef} style={{border: '1px solid black', padding: '20px', width: '794px', minHeight: "1123px", backgroundColor: 'white', color: 'black'}}>
          <h2>{formData.name}</h2>
          <p>Email: {formData.email}</p>
          <p>Phone: {formData.phone}</p>

          <h3>Education</h3>
          <p>{formData.school}</p>
          <p>{formData.studyTitle}</p>
          <p>{formData.studyDate}</p>

          <h3>Practical Experience</h3>
          <p>{formData.position} at {formData.company}</p>
          <p>{formData.responsibilities}</p>
          <p>{formData.startDate} - {formData.endDate}</p>
        </div>
        
        <div>
            <h4>General Information</h4>
            <General label="name" value={formData.name} onChange={v => handleChange('name', v)} />
            <General label="email" type="email" value={formData.email} onChange={v => handleChange('email', v)} />
            <General label="phone number" type="tel" value={formData.phone} onChange={v => handleChange('phone', v)} />

            <h4>Educational Experience</h4>
            <General label="School Name" value={formData.school} onChange={v => handleChange('school', v)} />
            <General label="Title of Study" value={formData.studyTitle} onChange={v => handleChange('studyTitle', v)} />
            <General label="Date of Study" type="date" value={formData.studyDate} onChange={v => handleChange('studyDate', v)} />
            
            <h4>Practical Experience</h4>
            <General label="Company Name" value={formData.company} onChange={v => handleChange('company', v)} />
            <General label="Position Title" value={formData.position} onChange={v => handleChange('position', v)} />
            <General label="Main Responsibilities" type="textarea" value={formData.responsibilities} onChange={v => handleChange('responsibilities', v)} />
            <General label="Start Date" type="date" value={formData.startDate} onChange={v => handleChange('startDate', v)} />
            <General label="End Date" type="date" value={formData.endDate} onChange={v => handleChange('endDate', v)} />
            
            <button onClick={() => toPDF()}>Download PDF</button>
        </div>
      </div>
    </>
  );
}