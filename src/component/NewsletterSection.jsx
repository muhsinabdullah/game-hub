import React, { useState } from 'react';

const NewsletterSection = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setSubscribed(true);
        setEmail('');
    };

    return (
        <section className="max-w-7xl mx-auto px-4 my-16">
            <div className="relative overflow-hidden rounded-3xl bg-base-200 border border-base-300 shadow-lg p-8 sm:p-12 lg:p-16">
                {/* Subtle Decorative Background Glows */}
                <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/15 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-secondary/15 blur-3xl"></div>

                <div className="relative z-10 max-w-2xl mx-auto text-center">
                    <span className="badge badge-primary badge-outline font-semibold mb-4 px-4 py-3">
                        Stay Updated
                    </span>

                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                        Join the GameHub Newsletter
                    </h2>

                    <p className="text-base-content/70 mt-3 text-sm sm:text-base leading-relaxed">
                        Get weekly updates on newly released indie titles, top-rated games, developer spotlights, and exclusive community picks straight to your inbox.
                    </p>

                    {subscribed ? (
                        <div className="mt-8 p-5 rounded-2xl bg-success/15 border border-success/30 text-center">
                            <p className="font-semibold text-success text-base">
                                Thanks for subscribing! You&apos;re on the list for upcoming GameHub updates.
                            </p>
                            <button
                                type="button"
                                onClick={() => setSubscribed(false)}
                                className="btn btn-ghost btn-xs mt-2 underline"
                            >
                                Subscribe another email
                            </button>
                        </div>
                    ) : (
                        <form
                            onSubmit={handleSubscribe}
                            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto"
                        >
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email address"
                                required
                                className="input input-bordered w-full bg-base-100 focus:input-primary"
                            />
                            <button
                                type="submit"
                                className="btn btn-primary w-full sm:w-auto px-8 shrink-0"
                            >
                                Subscribe
                            </button>
                        </form>
                    )}

                    <p className="text-xs text-base-content/50 mt-4">
                        No spam, ever. Unsubscribe anytime with one click.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default NewsletterSection;