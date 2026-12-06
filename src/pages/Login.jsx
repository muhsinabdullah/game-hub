import React, { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import logo from '../assets/Logo.jpg';
import { AuthContext } from '../Provider/AuthProvider';

const Login = () => {
    const { signInUser, signInWithGoogle } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [canResetPassword, setCanResetPassword] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const emailValue = form.email.value;
        const password = form.password.value;

        signInUser(emailValue, password)
            .then(() => {
                form.reset();
                setEmail('');
                setCanResetPassword(false);
                toast.success('Login successful!');
                setTimeout(() => {
                    navigate(from, { replace: true });
                }, 1000);
            })
            .catch((error) => {
                if (
                    error.code === 'auth/invalid-credential' ||
                    error.code === 'auth/wrong-password' ||
                    error.code === 'auth/user-not-found'
                ) {
                    setCanResetPassword(true);
                    toast.error('Invalid email or password. Please try again.');
                } else {
                    toast.error(error.message);
                }
            });
    };

    const handleGoogleSignIn = () => {
        signInWithGoogle()
            .then(() => {
                toast.success('Login with Google successful!');
                setTimeout(() => {
                    navigate(from, { replace: true });
                }, 1000);
            })
            .catch((error) => {
                toast.error(error.message);
            });
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-base-200/50">
            <ToastContainer position="top-right" autoClose={3000} />
            <div className="card w-full max-w-md bg-base-100 border border-base-300 shadow-xl">
                <div className="card-body p-8">
                    {/* Brand Header */}
                    <div className="flex flex-col items-center text-center mb-4">
                        <img
                            src={logo}
                            alt="GameHub Logo"
                            className="w-12 h-12 object-cover rounded-xl mb-3 shadow-sm"
                        />
                        <h2 className="text-2xl font-bold">Welcome Back</h2>
                        <p className="text-sm text-base-content/70 mt-1">
                            Sign in to access your GameHub library
                        </p>
                    </div>

                    {/* Login Form */}
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium">Email</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="gamer@gamehub.com"
                                required
                                className="input input-bordered w-full focus:input-primary"
                            />
                        </div>

                        <div className="form-control">
                            <div className="flex items-center justify-between">
                                <label className="label">
                                    <span className="label-text font-medium">Password</span>
                                </label>
                                {canResetPassword ? (
                                    <Link
                                        to="/forgot-password"
                                        state={{ email }}
                                        className="text-xs text-primary hover:underline"
                                    >
                                        Forgot password?
                                    </Link>
                                ) : (
                                    <span
                                        className="text-xs text-base-content/40 cursor-not-allowed select-none"
                                        title="Enter your credentials first to enable password reset"
                                    >
                                        Forgot password?
                                    </span>
                                )}
                            </div>
                            <input
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                required
                                className="input input-bordered w-full focus:input-primary"
                            />
                        </div>

                        <button type="submit" className="btn btn-primary w-full mt-2">
                            Login
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="divider text-xs text-base-content/50 my-4">OR</div>

                    {/* Google Login Button */}
                    <button
                        type="button"
                        onClick={handleGoogleSignIn}
                        className="btn btn-outline w-full gap-2"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path
                                fill="currentColor"
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            />
                            <path
                                fill="currentColor"
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            />
                            <path
                                fill="currentColor"
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                            />
                            <path
                                fill="currentColor"
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            />
                        </svg>
                        Continue with Google
                    </button>

                    {/* Register Link */}
                    <p className="text-center text-sm text-base-content/70 mt-4">
                        Don&apos;t have an account?{' '}
                        <Link to="/sign-up" className="text-primary font-semibold hover:underline">
                            Register
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;