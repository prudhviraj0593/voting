import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getElections } from '../services/api';

function Elections({ user }) {
  const [elections, setElections] = useState([]);

  useEffect(() => {
    fetchElections();
  }, []);

  const fetchElections = async () => {
    try {
      const response = await getElections();
      setElections(response.data);
    } catch (error) {
      console.error('Failed to fetch elections', error);
    }
  };

  return (
    <div className="pt-10">
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center justify-between min-h-[60vh] gap-12 mb-20">
        
        {/* Left Content */}
        <div className="w-full md:w-1/2 space-y-6">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-brand-dark uppercase">
            Online Voting
          </h1>
          <p className="text-gray-500 leading-relaxed max-w-lg text-sm md:text-base">
            Experience a secure, transparent, and seamless online voting platform. Participate in elections from anywhere in the world and make your voice heard. Your vote shapes the future—ensure it counts with our reliable and modern digital voting solution.
          </p>
          <div className="pt-4">
            <button className="bg-brand-yellow hover:bg-yellow-400 text-white font-bold py-3 px-8 rounded-full uppercase tracking-wider text-sm transition-all shadow-lg shadow-yellow-500/30">
              Read More
            </button>
          </div>
        </div>

        {/* Right Content - Illustration Placeholder */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end relative">
          <div className="w-full max-w-md aspect-square bg-gray-50 rounded-3xl shadow-2xl overflow-hidden border-8 border-white relative flex items-center justify-center">
             {/* Simple visual representation of voting box */}
             <div className="w-48 h-64 bg-gray-200 rounded-lg flex flex-col items-center justify-center shadow-inner relative z-10">
               <div className="w-32 h-4 bg-gray-800 rounded-full mb-8"></div>
               <div className="text-2xl font-bold tracking-widest text-gray-700">VOTE</div>
               <div className="w-16 h-20 border-2 border-gray-400 mt-8 flex items-center justify-center rounded">
                 <div className="w-8 h-10 border border-gray-400 rounded-sm bg-white"></div>
               </div>
             </div>
             
             {/* Decorative abstract elements */}
             <div className="absolute top-10 -right-10 w-32 h-32 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
             <div className="absolute bottom-10 -left-10 w-40 h-40 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
          </div>
        </div>

      </div>

      {/* Elections List Section */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b pb-4">Active Elections</h2>
        
        {elections.length === 0 ? (
          <div className="bg-gray-50 rounded-xl p-8 text-center text-gray-500">
            No elections found at the moment. Check back later.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {elections.map((election) => (
              <div key={election.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-xl transition-shadow duration-300 group">
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-yellow transition-colors">{election.title}</h3>
                <p className="text-gray-500 text-sm mb-6 line-clamp-3">{election.description}</p>
                
                <div className="flex flex-col space-y-3">
                  <Link 
                    to={`/candidates/${election.id}`} 
                    className="text-center bg-gray-900 hover:bg-gray-800 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    View Candidates & Vote
                  </Link>
                  {user && user.role === 'ADMIN' && (
                    <Link 
                      to={`/results/${election.id}`} 
                      className="text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      View Results
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Elections;
