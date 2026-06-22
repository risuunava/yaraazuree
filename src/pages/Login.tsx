import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/admin');
    } catch (err: any) {
      setError(err.message || 'Gagal login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-paper via-paper to-accent/20" />
      
      <div className="w-full max-w-md bg-paper border border-accent p-8 md:p-12 z-10 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="font-serif text-4xl text-ink font-light mb-2">Admin</h1>
          <p className="font-mono text-xs text-ink-muted uppercase tracking-widest">
            Portfolio Workspace
          </p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm p-3 mb-6 font-sans">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block font-mono text-xs text-ink-muted uppercase tracking-wider mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full bg-transparent border-b border-accent focus:border-ink text-ink font-sans py-2 outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block font-mono text-xs text-ink-muted uppercase tracking-wider mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full bg-transparent border-b border-accent focus:border-ink text-ink font-sans py-2 outline-none transition-colors"
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-ink text-paper font-mono text-xs uppercase tracking-widest py-4 hover:bg-ink-muted transition-colors disabled:opacity-50 mt-8"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
        
        <div className="mt-8 text-center">
           <button onClick={() => navigate('/')} className="font-mono text-xs text-ink-muted hover:text-ink transition-colors cursor-pointer">
              ← Back to Portfolio
           </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
