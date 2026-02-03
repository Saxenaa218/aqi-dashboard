import React from 'react';
import "./Test.scss";

const Test: React.FC = () => {
    return (
        <div className="test container mx-auto px-4 py-8">
            <header className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Test Page</h2>
                <p className="text-gray-600">This is a test route</p>
            </header>
            
            <main className="body space-y-8">
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-xl font-semibold text-gray-700 mb-4">Welcome to the Test Route</h3>
                    <p className="text-gray-600">
                        This is a new route created for testing purposes. You can add your custom content here.
                    </p>
                </div>
            </main>
        </div>
    )
}

export default Test;
