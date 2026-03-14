import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Signup({ onSignup }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    company: ''
  });

  const handleSubmit = () => {
    if (onSignup) {
      onSignup({
        name: formData.name,
        email: formData.email
      });
    }
    navigate('/profile');
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="p-6 pt-12 h-full bg-white flex flex-col">
      <div className="mb-8">
        <h1 className="text-[28px] font-bold text-[#1D2226] mb-3">
          Create your<br />PopX account
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        <Input 
          label="Full Name" 
          placeholder="Enter full name" 
          required 
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
        />
        <Input 
          label="Phone number" 
          placeholder="Enter phone number" 
          required 
          value={formData.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
        />
        <Input 
          label="Email address" 
          placeholder="Enter email address" 
          required 
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />
        <Input 
          label="Password" 
          placeholder="Enter password" 
          required 
          type="password" 
          value={formData.password}
          onChange={(e) => handleChange('password', e.target.value)}
        />
        <Input 
          label="Company name" 
          placeholder="Enter company name" 
          value={formData.company}
          onChange={(e) => handleChange('company', e.target.value)}
        />

        <div className="mt-4">
          <label className="text-[15px] font-medium text-[#1D2226] block mb-3">
            Are you an Agency?<span className="text-red-500">*</span>
          </label>
          <div className="flex gap-8">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input type="radio" name="agency" className="sr-only peer" defaultChecked />
                <div className="w-6 h-6 border-2 border-[#D1D5DB] rounded-full peer-checked:border-[#6C25FF] transition-all"></div>
                <div className="absolute w-3.5 h-3.5 bg-[#6C25FF] rounded-full opacity-0 peer-checked:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-[15px] text-[#1D2226]">Yes</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative flex items-center justify-center">
                <input type="radio" name="agency" className="sr-only peer" />
                <div className="w-6 h-6 border-2 border-[#D1D5DB] rounded-full peer-checked:border-[#6C25FF] transition-all"></div>
                <div className="absolute w-3.5 h-3.5 bg-[#6C25FF] rounded-full opacity-0 peer-checked:opacity-100 transition-opacity"></div>
              </div>
              <span className="text-[15px] text-[#1D2226]">No</span>
            </label>
          </div>
        </div>
      </div>

      <div className="pt-4 mt-auto relative z-10">
        <Button 
          className="w-full py-4 text-white !bg-[#6C25FF] hover:!bg-[#5b1ed9] rounded-md transition-colors shadow-none"
          onClick={handleSubmit}
        >
          Create Account
        </Button>
      </div>
    </div>
  );
}
