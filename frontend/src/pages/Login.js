import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { toast } from 'sonner';
import { Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authService.login(formData);
      login(response.access_token, response.user);
      toast.success('Login successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A1929] via-[#0f2942] to-[#0A1929] flex items-center justify-center px-4" data-testid="login-page">
      <Card className="w-full max-w-md bg-slate-800/80 backdrop-blur-sm border-slate-700">
        <CardHeader className="space-y-1">
          <CardTitle className="text-3xl font-bold text-white flex items-center">
            <LogIn className="w-7 h-7 mr-2 text-cyan-400" />
            Welcome Back
          </CardTitle>
          <CardDescription className="text-slate-400">
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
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
                data-testid="login-email-input"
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
                className="bg-slate-900 border-slate-700 text-white placeholder:text-slate-500"
                data-testid="login-password-input"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white"
              disabled={loading}
              data-testid="login-submit-btn"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="mt-4 text-center">
            <span className="text-slate-400">Don't have an account? </span>
            <Link to="/signup" className="text-cyan-400 hover:text-cyan-300 font-medium" data-testid="login-signup-link">
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
