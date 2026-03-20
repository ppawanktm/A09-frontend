'use client'
import { useState } from 'react';
import { useSession } from 'next-auth/react';

export default function Banner() {
    const covers = ['/img/cover.jpg', '/img/cover2.jpg', '/img/cover3.jpg', '/img/cover4.jpg'];
    const [index, setIndex] = useState(0);
    const { data: session } = useSession();

    return (
        <div className="w-full relative h-[450px] overflow-hidden" onClick={() => setIndex((index + 1) % 4)}>
            <img 
                src={covers[index]} 
                alt="Banner" 
                className="w-full h-full object-cover cursor-pointer"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <div className="bg-white/80 px-10 py-6 rounded-xl shadow-xl border border-white/50 backdrop-blur-sm text-center">
                    <h1 className="text-4xl font-serif font-bold text-[#704F54] mb-2">
                        {session ? `Welcome ${session.user?.name}` : 'Where every event finds its venue'}
                    </h1>
                    <p className="text-lg text-gray-700 font-medium">
                        Experience the epitome of elegance. From romantic weddings to exclusive soirées, discover breathtaking spaces curated to make your most cherished moments truly unforgettable
                    </p>
                </div>
            </div>
        </div>
    );
}