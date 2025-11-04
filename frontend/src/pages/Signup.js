import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { toast } from 'sonner';
import { Mail, Lock, User, Phone, UserPlus } from 'lucide-react';

const Signup = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    full_name: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authService.signup(formData);
      login(response.access_token, response.user);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1929] via-[#0f2942] to-[#0A1929] flex items-center justify-center px-4" data-testid="signup-page">
      <Card className="w-full max-w-md bg-slate-800/80 backdrop-blur-sm border-slate-700">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl font-bold text-white flex items-center">
            <UserPlus className="w-7 h-7 mr-2 text-cyan-400" />
            Create Account
          </CardTitle>
          <CardDescription className="text-slate-400">
            Join ParkAstraX and start parking smarter
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="full_name" className="text-white flex items-center">
                <User className="w-4 h-4 mr-1 text-cyan-400" />
                Full Name
              </Label>
              <Input
                id="full_name"
                type="text"
                placeholder="John Doe"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                required
                className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
                data-testid="signup-fullname-input"
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-white flex items-center">
                <Mail className="w-4 h-4 mr-1 text-cyan-400" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
                data-testid="signup-email-input"
              />
            </div>

            <div>
              <Label htmlFor="phone" className="text-white flex items-center">
                <Phone className="w-4 h-4 mr-1 text-cyan-400" />
                Phone (Optional)
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
                data-testid="signup-phone-input"
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-white flex items-center">
                <Lock className="w-4 h-4 mr-1 text-cyan-400" />
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                minLength={6}
                className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
                data-testid="signup-password-input"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
              disabled={loading}
              data-testid="signup-submit-btn"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <span className="text-slate-400">Already have an account? </span>
            <Link to="/login" className="text-cyan-400 hover:text-cyan-300 font-medium" data-testid="signup-login-link">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Signup;
