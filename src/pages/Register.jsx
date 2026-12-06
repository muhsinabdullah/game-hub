import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import logo from '../assets/Logo.jpg';
import { AuthContext } from '../Provider/AuthProvider';

const Register = () => {
    const { createUser, updateUserProfile, signInWithGoogle, setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const photo = form.photo.value;
        const password = form.password.value;

        // Password Verification
        if (password.length < 6) {
            toast.error('Password must be at least 6 characters long.');
            return;
        }
        if (!/[A-Z]/.test(password)) {
            toast.error('Password must contain at least one uppercase letter.');
            return;
        }
        if (!/[a-z]/.test(password)) {
            toast.error('Password must contain at least one lowercase letter.');
            return;
        }

        createUser(email, password)
            .then((result) => {
                const createdUser = result.user;
                updateUserProfile(name, photo)
                    .then(() => {
                        setUser({ ...createdUser, displayName: name, photoURL: photo });
                        form.reset();
                        toast.success('Registration successful!');
                        setTimeout(() => {
                            navigate('/');
                        }, 1000);
                    })
                    .catch((error) => {
                        toast.error(error.message);
                    });
            })
            .catch((error) => {
                toast.error(error.message);
            });
    };

    const handleGoogleSignIn = () => {
        signInWithGoogle()
            .then(() => {
                toast.success('Signed in with Google!');
                setTimeout(() => {
                    navigate('/');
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
                        <h2 className="text-2xl font-bold">Create an Account</h2>
                        <p className="text-sm text-base-content/70 mt-1">
                            Join GameHub to explore and manage your games
                        </p>
                    </div>

                    {/* Register Form */}
                    <form onSubmit={handleRegister} className="space-y-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium">Name</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Your full name"
                                required
                                className="input input-bordered w-full focus:input-primary"
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium">Email</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                placeholder="gamer@gamehub.com"
                                required
                                className="input input-bordered w-full focus:input-primary"
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium">Photo URL</span>
                            </label>
                            <input
                                type="url"
                                name="photo"
                                placeholder="https://example.com/photo.jpg"
                                required
                                className="input input-bordered w-full focus:input-primary"
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium">Password</span>
                            </label>
                            <input
                                type="password"
                                name="password"
                                placeholder="••••••••"
                                required
                                className="input input-bordered w-full focus:input-primary"
                            />
                        </div>

                        <button type="submit" className="btn btn-primary w-full mt-2">
                            Register
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="divider text-xs text-base-content/50 my-4">OR</div>

                    {/* Google Register Button */}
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

                    {/* Login Link */}
                    <p className="text-center text-sm text-base-content/70 mt-4">
                        Already have an account?{' '}
                        <Link to="/login" className="text-primary font-semibold hover:underline">
                            Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;