import React, { useContext } from 'react';
import { Link } from 'react-router';
import logo from '../assets/Logo.jpg';
import { AuthContext } from '../Provider/AuthProvider';

const Profile = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-base-200/50">
            <div className="card w-full max-w-md bg-base-100 border border-base-300 shadow-xl">
                <div className="card-body p-8">
                    {/* Avatar & Header */}
                    <div className="flex flex-col items-center text-center mb-4">
                        <img
                            src={user?.photoURL || logo}
                            alt={user?.displayName || 'User Avatar'}
                            className="w-24 h-24 rounded-full object-cover border-2 border-primary mb-3 shadow-md"
                        />
                        <h2 className="text-2xl font-bold">
                            {user?.displayName || 'User Profile'}
                        </h2>
                        <p className="text-sm text-base-content/70 mt-1">
                            Account Information
                        </p>
                    </div>

                    {/* Non-editable User Details */}
                    <div className="space-y-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium">Name</span>
                            </label>
                            <input
                                type="text"
                                value={user?.displayName || 'Not provided'}
                                readOnly
                                className="input input-bordered w-full bg-base-200/60 cursor-not-allowed focus:outline-none"
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium">Email</span>
                            </label>
                            <input
                                type="email"
                                value={user?.email || 'Not provided'}
                                readOnly
                                className="input input-bordered w-full bg-base-200/60 cursor-not-allowed focus:outline-none"
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium">Photo URL</span>
                            </label>
                            <input
                                type="text"
                                value={user?.photoURL || 'Not provided'}
                                readOnly
                                className="input input-bordered w-full bg-base-200/60 cursor-not-allowed focus:outline-none"
                            />
                        </div>

                        {/* Update Button */}
                        <div className="pt-2">
                            <Link to="/update-profile" className="btn btn-primary w-full">
                                Update Profile
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;