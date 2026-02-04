import React from 'react';

// Tailwind CSS Integration Test Component
// This component verifies Tailwind CSS is working correctly with responsive design, 
// colors, shadows, and hover effects.

const TailwindTest: React.FC = () => {
    return (
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl">
            <div className="md:flex">
                <div className="md:shrink-0">
                    <div className="h-48 w-full object-cover md:h-full md:w-48 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500"></div>
                </div>
                <div className="p-8">
                    <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">Tailwind CSS</div>
                    <p className="block mt-1 text-lg leading-tight font-medium text-black hover:underline">Successfully Integrated!</p>
                    <p className="mt-2 text-slate-500">
                        This test component shows that Tailwind CSS is working correctly with responsive design, 
                        colors, shadows, and hover effects.
                    </p>
                    <div className="mt-4">
                        <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                            Test Button
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TailwindTest;
