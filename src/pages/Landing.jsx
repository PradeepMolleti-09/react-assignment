import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-end h-full p-6 pb-12 bg-white">
      <div className="mb-8">
        <h1 className="text-[28px] font-bold text-[#1D2226] mb-2 leading-tight">
          Welcome to PopX
        </h1>
        <p className="text-[#6B7280] text-lg leading-relaxed opacity-60">
          Lorem ipsum dolor sit amet,<br />
          consectetur adipiscing elit,
        </p>
      </div>

      <div className="space-y-3">
        <Button 
          className="w-full py-4 text-white !bg-[#6C25FF] hover:!bg-[#5b1ed9] rounded-md transition-colors"
          onClick={() => navigate('/signup')}
        >
          Create Account
        </Button>
        <Button 
          className="w-full py-4 !text-[#1D2226] !bg-[#CBC9FF] hover:!bg-[#b5b3f0] rounded-md shadow-none transition-colors"
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </Button>
      </div>
    </div>
  );
}
