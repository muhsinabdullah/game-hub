import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';

const TopRated = () => {
    const [games, setGames] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        fetch('/games.json')
            .then((res) => res.json())
            .then((data) => {
                const ranked = [...data].sort(
                    (a, b) => Number(b.ratings) - Number(a.ratings)
                );
                setGames(ranked);
            })
            .catch((err) => console.log(err));
    }, []);

    const categories = ['All', ...new Set(games.map((g) => g.category).filter(Boolean))];

    const filteredGames =
        selectedCategory === 'All'
            ? games
            : games.filter((game) => game.category === selectedCategory);

    return (
        <div className="max-w-7xl mx-auto px-4 my-12 min-h-[70vh]">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-8">
                <span className="badge badge-warning font-semibold mb-3 px-4 py-3">
                    ★ Hall of Fame
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold">Top Rated Games</h2>
                <p className="text-base-content/70 mt-2 text-sm sm:text-base">
                    Explore the highest-rated titles on GameHub, ranked by player scores and filtered by genre.
                </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
                {categories.map((category) => (
                    <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={`btn btn-sm ${
                            selectedCategory === category ? 'btn-primary' : 'btn-outline'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Ranked List */}
            <div className="space-y-4">
                {filteredGames.map((game, index) => (
                    <div
                        key={game.id}
                        className="card sm:card-side bg-base-100 border border-base-300 shadow-md hover:shadow-lg transition-shadow overflow-hidden"
                    >
                        {/* Rank Number */}
                        <div className="bg-base-200 flex items-center justify-center px-6 py-4 sm:py-0 font-black text-2xl text-primary shrink-0">
                            #{index + 1}
                        </div>

                        {/* Cover Photo */}
                        <figure className="sm:w-52 h-44 sm:h-auto shrink-0">
                            <img
                                src={game.coverPhoto}
                                alt={game.title}
                                className="w-full h-full object-cover"
                            />
                        </figure>

                        {/* Game Info */}
                        <div className="card-body justify-between">
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <h3 className="card-title text-xl">{game.title}</h3>
                                    <span className="badge badge-warning font-bold">
                                        ★ {game.ratings}
                                    </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 mt-1">
                                    {game.category && (
                                        <span className="badge badge-outline badge-sm">
                                            {game.category}
                                        </span>
                                    )}
                                    {game.developer && (
                                        <span className="text-xs text-base-content/60">
                                            by {game.developer}
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm text-base-content/75 line-clamp-2 mt-3">
                                    {game.description}
                                </p>
                            </div>

                            <div className="card-actions justify-end mt-4">
                                <Link
                                    to={`/game/${game.id}`}
                                    className="btn btn-primary btn-sm"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TopRated;