import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';

const GameDetails = () => {
    const { id } = useParams();
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/games.json')
            .then((res) => res.json())
            .then((data) => {
                const foundGame = data.find((item) => String(item.id) === String(id));
                setGame(foundGame);
                setLoading(false);
            })
            .catch((err) => {
                console.log(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
        );
    }

    if (!game) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
                <h2 className="text-3xl font-bold mb-2">Game Not Found</h2>
                <p className="text-base-content/70 mb-6">
                    The game you are looking for does not exist or may have been removed.
                </p>
                <Link to="/games" className="btn btn-primary">
                    Back to All Games
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-4 my-12">
            {/* Back Navigation */}
            <div className="mb-6">
                <Link to="/games" className="btn btn-ghost btn-sm gap-2">
                    ← Back to All Games
                </Link>
            </div>

            {/* Game Details Card */}
            <div className="card bg-base-100 border border-base-300 shadow-xl overflow-hidden">
                {/* Hero Cover Image */}
                <figure className="w-full bg-black">
                    <img
                        src={game.coverPhoto}
                        alt={game.title}
                        className="w-full max-h-[460px] object-contain mx-auto"
                    />
                </figure>

                <div className="card-body p-6 sm:p-10">
                    {/* Title, Category & Rating */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-base-300 pb-6">
                        <div>
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                                {game.category && (
                                    <span className="badge badge-primary badge-outline font-medium">
                                        {game.category}
                                    </span>
                                )}
                                <span className="badge badge-ghost text-xs">
                                    ID: #{game.id}
                                </span>
                            </div>
                            <h1 className="text-3xl sm:text-4xl font-bold">{game.title}</h1>
                        </div>

                        {game.ratings && (
                            <div className="flex items-center gap-2 bg-warning/15 border border-warning/30 px-4 py-2 rounded-xl">
                                <span className="text-warning text-xl">★</span>
                                <div>
                                    <p className="text-lg font-bold leading-none">{game.ratings}</p>
                                    <p className="text-xs text-base-content/60">User Rating</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Metadata Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
                        <div className="p-4 rounded-xl bg-base-200/60 border border-base-300">
                            <p className="text-xs uppercase tracking-wider text-base-content/60 font-semibold">
                                Developer
                            </p>
                            <p className="text-base font-bold mt-1">
                                {game.developer || 'Unknown Studio'}
                            </p>
                        </div>

                        <div className="p-4 rounded-xl bg-base-200/60 border border-base-300">
                            <p className="text-xs uppercase tracking-wider text-base-content/60 font-semibold">
                                Genre / Category
                            </p>
                            <p className="text-base font-bold mt-1">
                                {game.category || 'General'}
                            </p>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <h3 className="text-xl font-bold">About This Game</h3>
                        <p className="text-base-content/80 leading-relaxed text-base">
                            {game.description}
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="card-actions justify-end items-center gap-3 mt-8 pt-6 border-t border-base-300">
                        <Link to="/" className="btn btn-outline">
                            Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GameDetails;