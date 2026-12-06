import React, { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import logo from '../assets/Logo.jpg';
import { AuthContext } from '../Provider/AuthProvider';

const ForgotPassword = () => {
    const { resetPassword } = useContext(AuthContext);
    const location = useLocation();
    const [email, setEmail] = useState(location.state?.email || '');

    const handleResetPassword = (e) => {
        e.preventDefault();

        resetPassword(email)
            .then(() => {
                toast.success('Password reset email sent! Redirecting to Gmail...');
                setTimeout(() => {
                    window.location.href = 'https://mail.google.com';
                }, 1200);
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
                        <h2 className="text-2xl font-bold">Reset Password</h2>
                        <p className="text-sm text-base-content/70 mt-1">
                            Enter your email to receive a password reset link
                        </p>
                    </div>

                    {/* Reset Form */}
                    <form onSubmit={handleResetPassword} className="space-y-4">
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

                        <button type="submit" className="btn btn-primary w-full mt-2">
                            Reset Password
                        </button>
                    </form>

                    {/* Back to Login */}
                    <p className="text-center text-sm text-base-content/70 mt-4">
                        Remember your password?{' '}
                        <Link to="/login" className="text-primary font-semibold hover:underline">
                            Back to Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ForgotPassword;