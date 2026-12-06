import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';

const PopularSection = () => {

    const [games, setGames] = useState([]);
    useEffect(() => {
        fetch('./games.json')
            .then(res => res.json())
            .then(data => {
                const sortedGames = [...data].sort(
                    (a, b) => Number(b.ratings) - Number(a.ratings)
                );
                setGames(sortedGames);
            })
            .catch(err => console.log(err))
    }, [])

    return (
        <div className='max-w-7xl mx-auto px-4 my-12'>
            <div>
                <h3 className='text-3xl text-center font-bold'>Popular Games</h3>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10'>
                {
                    games.slice(0, 6).map((game) =>
                        <Link
                            key={game?.id}
                            to={`/game/${game?.id}`}
                            className="card bg-base-100 border border-base-300 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
                        >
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
                                {game?.category && (
                                    <span className="badge badge-outline badge-sm">
                                        {game.category}
                                    </span>
                                )}
                                <p className="text-base-content/70 line-clamp-2">{game?.description}</p>
                                <div className="card-actions justify-between items-center mt-4">
                                    <span className="text-xs text-base-content/60 font-medium">
                                        {game?.developer}
                                    </span>
                                    <span className="btn btn-primary btn-sm">
                                        View Details
                                    </span>
                                </div>
                            </div>
                        </Link>
                    )
                }
            </div>
            <div className="flex justify-center mt-10">
                <Link to="/games" className="btn btn-primary">
                    See All Games
                </Link>
            </div>
        </div>
    );
};

export default PopularSection;