import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import logo from '../assets/Logo.jpg';
import { AuthContext } from '../Provider/AuthProvider';

const UpdateProfile = () => {
    const { user, updateUserProfile, setUser } = useContext(AuthContext);
    const [name, setName] = useState(user?.displayName || '');
    const [photo, setPhoto] = useState(user?.photoURL || '');
    const navigate = useNavigate();

    const handleUpdate = (e) => {
        e.preventDefault();

        updateUserProfile(name, photo)
            .then(() => {
                setUser({ ...user, displayName: name, photoURL: photo });
                toast.success('Profile updated successfully!');
                setTimeout(() => {
                    navigate('/profile');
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
                            src={photo || logo}
                            alt="Profile Preview"
                            className="w-20 h-20 object-cover rounded-full border-2 border-primary mb-3 shadow-sm"
                        />
                        <h2 className="text-2xl font-bold">Update Profile</h2>
                        <p className="text-sm text-base-content/70 mt-1">
                            Update your display name and profile picture
                        </p>
                    </div>

                    {/* Update Form */}
                    <form onSubmit={handleUpdate} className="space-y-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-medium">Name</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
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
                                value={photo}
                                onChange={(e) => setPhoto(e.target.value)}
                                placeholder="https://example.com/photo.jpg"
                                required
                                className="input input-bordered w-full focus:input-primary"
                            />
                        </div>

                        <button type="submit" className="btn btn-primary w-full mt-2">
                            Update Information
                        </button>
                    </form>

                    {/* Cancel / Back Link */}
                    <p className="text-center text-sm text-base-content/70 mt-4">
                        <Link to="/profile" className="text-primary font-semibold hover:underline">
                            Cancel &amp; Back to Profile
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default UpdateProfile;