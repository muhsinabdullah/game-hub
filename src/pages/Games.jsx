import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import bannerImg from '../assets/gbannerImg.jpg';

const Games = () => {
    const [games, setGames] = useState([]);

    useEffect(() => {
        fetch('/games.json')
            .then(res => res.json())
            .then(data => setGames(data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div className='max-w-7xl mx-auto px-4 my-8'>
            {/* Standalone Banner Image */}
            <div className="w-full rounded-2xl overflow-hidden shadow-lg bg-black mb-10">
                <img
                    src={bannerImg}
                    alt="All Games Banner"
                    className="w-full max-h-[420px] object-contain mx-auto"
                />
            </div>

            {/* Page Heading */}
            <div>
                <h3 className='text-3xl text-center font-bold'>All Games ({games.length})</h3>
            </div>

            {/* Games Grid */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10'>
                {
                    games.map((game, index) => (
                        <div key={game?.id || index} className="card bg-base-100 border border-base-300 shadow-md hover:shadow-xl transition-shadow">
                            <figure className="h-52 w-full overflow-hidden">
                                <img
                                    src={game?.coverPhoto}
                                    alt={game?.title}
                                    className="w-full h-full object-cover"
                                />
                            </figure>
                            <div className="card-body">
                                <div className="flex items-center justify-between gap-2">
                                    <h2 className="card-title">{game?.title}</h2>
                                    {game?.ratings && (
                                        <span className="badge badge-warning font-semibold">
                                            ★ {game.ratings}
                                        </span>
                                    )}
                                </div>
                                <p className="text-base-content/70 line-clamp-2">{game?.description}</p>
                                <div className="card-actions justify-end mt-4">
                                    <Link to={`/game/${game?.id}`} className="btn btn-primary btn-sm">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default Games;