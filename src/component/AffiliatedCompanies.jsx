import React from 'react';

const AffiliatedCompanies = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 my-16">
            <div className="relative overflow-hidden rounded-3xl bg-base-200 border border-base-300 shadow-lg p-8 sm:p-12">
                {/* Subtle Decorative Background Glows (Matching NewsletterSection) */}
                <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/15 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-secondary/15 blur-3xl"></div>

                <div className="relative z-10">
                    {/* Centered Heading */}
                    <h3 className="text-center text-lg sm:text-xl font-bold mb-8">
                        Trusted by leading game studios &amp; partners
                    </h3>

                    {/* Horizontal Logo Row */}
                    <div className="flex flex-wrap items-center justify-center md:justify-between gap-8 sm:gap-12 max-w-5xl mx-auto">
                        {/* Studio 1 */}
                        <span className="text-xl sm:text-2xl font-black tracking-wider text-primary select-none">
                            NEXON
                        </span>

                        {/* Studio 2 */}
                        <div className="flex flex-col items-center select-none">
                            <span className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none">
                                steam
                            </span>
                            <svg className="w-14 h-2.5 text-[#FF9900] -mt-0.5" viewBox="0 0 60 12" fill="none">
                                <path
                                    d="M4 3C18 10 42 10 55 3M55 3L50 2M55 3L52 7"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        {/* Studio 3 */}
                        <div className="flex items-center gap-1.5 text-base-content/75 select-none">
                            <span className="text-xl font-bold">✦</span>
                            <span className="text-lg sm:text-xl font-extrabold tracking-widest">
                                MOONSTAR
                            </span>
                        </div>

                        {/* Studio 4 */}
                        <div className="flex items-center text-lg sm:text-xl font-extrabold tracking-wide select-none">
                            <span>ST</span>
                            <span className="text-[#E85D2A] mx-0.5">★</span>
                            <span>R+</span>
                        </div>

                        {/* Studio 5 */}
                        <div className="flex items-center gap-1.5 select-none">
                            <span className="w-5 h-5 rounded-full bg-[#E68A2E] text-white text-xs flex items-center justify-center font-bold">
                                ✳
                            </span>
                            <span className="text-lg sm:text-xl font-bold tracking-tight">
                                <span>pixel</span>
                                <span className="text-[#E68A2E]">forge</span>
                            </span>
                        </div>

                        {/* Studio 6 */}
                        <div className="flex items-center gap-2 select-none">
                            <span className="text-lg font-bold tracking-tighter text-primary">
                                ⥊
                            </span>
                            <span className="text-lg sm:text-xl font-medium tracking-tight">
                                ubisoft
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AffiliatedCompanies;