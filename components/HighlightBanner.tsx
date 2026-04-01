import React from 'react';
import FadeIn from './FadeIn';

const HighlightBanner: React.FC = () => {
    return (
        <div className="container mx-auto px-6 mb-32">
            <FadeIn direction="up">
                <div className="relative w-full h-[400px] md:h-[550px] bg-stone-900 rounded-[3rem] overflow-hidden  shadow-2xl flex flex-col items-end justify-center text-right px-6 md:px-12 lg:px-20 group">
                    {/* Background Image */}
                    <img
                        src="/banner/3.png"
                        alt="Talk Jhal Menu Highlight"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />

                    {/* Content superimposed on the background right side */}
                    <div className="relative z-10 max-w-xl lg:max-w-2xl flex flex-col items-end">
                        <span className="inline-block h-1 lg:h-2 w-12 lg:w-20 bg-red-600 mb-6 shadow-2xl"></span>
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter leading-tight drop-shadow-[0_10px_20px_rgba(0,0,0,1)]">
                            DFW's First <span className="text-yellow-400 block italic mt-2">Authentic Fuchka Spot</span>
                        </h2>
                        <p className="text-white text-lg md:text-2xl leading-relaxed font-black drop-shadow-[0_4px_15px_rgba(0,0,0,1)]">
                            Talk Jhal is bringing the unmatched heat, tang, and crunch of Dhaka's streets directly to Texas. From completely original handmade spice blends to crispy, shatter-in-your-mouth fuchka shells—this is as authentic as it gets.
                        </p>
                    </div>
                </div>
            </FadeIn>
        </div>
    );
};

export default HighlightBanner;
