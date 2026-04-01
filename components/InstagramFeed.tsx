import React, { useEffect } from 'react';

const InstagramFeed: React.FC = () => {
    useEffect(() => {
        // Dynamically load the Instagram embed script
        const script = document.createElement('script');
        script.src = "//www.instagram.com/embed.js";
        script.async = true;
        document.body.appendChild(script);

        // After adding the script or if it's already there, process embeds
        if ((window as any).instgrm) {
            (window as any).instgrm.Embeds.process();
        }

        return () => {
            // Optional cleanup
        };
    }, []);

    const postUrls = [
        "https://www.instagram.com/p/DWffX3BjXju/?utm_source=ig_embed&utm_campaign=loading",
        "https://www.instagram.com/reel/DWecnGbAEon/?utm_source=ig_embed&utm_campaign=loading",
        "https://www.instagram.com/p/DWcIvF-Cego/?utm_source=ig_embed&utm_campaign=loading",
        "https://www.instagram.com/p/DWZkztnCftJ/?utm_source=ig_embed&utm_campaign=loading"
    ];

    return (
        <section className="py-24 bg-stone-950">
            <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="inline-block h-1 w-12 bg-red-600 mb-6"></span>
                        <h4 className="text-red-500 font-black tracking-[0.4em] uppercase mb-4 text-xs">Follow Us</h4>
                        <h2 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tight">On Instagram</h2>
                    </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 justify-items-center">
                    {postUrls.map((url, index) => (
                        <div key={index} className="w-full flex justify-center mt-6 xl:mt-0">
                                {/* Strict CSS crop: outer container is a fixed square that hides overflow */}
                                <div className="w-[326px] h-[326px] overflow-hidden rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.5)] border-2 border-stone-800 relative bg-stone-900">
                                    {/* Inner container pulls the iframe up by 66px to hide the profile header */}
                                    <div className="absolute top-[-66px] left-0 w-full pointer-events-none">
                                        <blockquote
                                            className="instagram-media"
                                            data-instgrm-permalink={url}
                                            data-instgrm-version="14"
                                            style={{
                                                background: '#FFF',
                                                border: 0,
                                                margin: 0,
                                                padding: 0,
                                                width: '100%',
                                                minWidth: '326px'
                                            }}
                                        >
                                            <div style={{ padding: '16px' }}>
                                                <a
                                                    href={url}
                                                    style={{ background: '#FFFFFF', lineHeight: 0, padding: 0, textAlign: 'center', textDecoration: 'none', width: '100%' }}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    View this post on Instagram
                                                </a>
                                            </div>
                                        </blockquote>
                                    </div>
                                    {/* A clickable overlay so the user can still click the image to go to Instagram since pointer-events are disabled on the iframe to prevent accidental pauses/clicks on hidden elements */}
                                    <a href={url} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10 block"></a>
                                </div>
                            </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default InstagramFeed;
