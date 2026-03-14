import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Input from '../components/Input';
import Button from '../components/Button';

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = () => {
    // Basic simulation: using the login email as the display name part
    const mockName = formData.email.split('@')[0] || "User";
    if (onLogin) {
      onLogin({
        name: mockName.charAt(0).toUpperCase() + mockName.slice(1),
        email: formData.email || "user@example.com"
      });
    }
    navigate('/profile');
  };

  return (
    <div className="p-6 pt-12 h-full bg-white flex flex-col">
      <div className="mb-10">
        <h1 className="text-[28px] font-bold text-[#1D2226] mb-3">
          Signin to your<br />PopX account
        </h1>
        <p className="text-[#6B7280] text-lg leading-relaxed opacity-60">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex-1">
          <Input 
            label="Email Address"
            placeholder="Enter email address"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <Input 
            label="Password"
            placeholder="Enter password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
        </div>
        
        <Button 
          className={`w-full py-4 text-white rounded-md shadow-none mb-6 transition-colors ${
            formData.email && formData.password 
            ? '!bg-[#6C25FF] hover:!bg-[#5b1ed9] cursor-pointer' 
            : '!bg-[#CBCBCB] cursor-not-allowed'
          }`}
          onClick={formData.email && formData.password ? handleSubmit : undefined}
        >
          Login
        </Button>
      </div>
    </div>
  );
}
