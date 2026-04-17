import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCandidatesByElection, getVoteCountByCandidate, getElectionById } from '../services/api';

function Results() {
  const { electionId } = useParams();
  const [election, setElection] = useState(null);
  const [results, setResults] = useState([]);
  const [totalVotes, setTotalVotes] = useState(0);

  useEffect(() => {
    fetchResults();
  }, [electionId]);

  const fetchResults = async () => {
    try {
      const electionRes = await getElectionById(electionId);
      setElection(electionRes.data);

      const candidatesRes = await getCandidatesByElection(electionId);
      const candidates = candidatesRes.data;

      let total = 0;
      const resultsData = await Promise.all(
        candidates.map(async (candidate) => {
          const countRes = await getVoteCountByCandidate(candidate.id);
          total += countRes.data;
          return {
            ...candidate,
            votes: countRes.data
          };
        })
      );

      // Sort by votes descending
      resultsData.sort((a, b) => b.votes - a.votes);
      setResults(resultsData);
      setTotalVotes(total);

    } catch (error) {
      console.error('Failed to fetch results', error);
    }
  };

  return (
    <div className="pt-10 max-w-4xl mx-auto">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Results: {election?.title || 'Loading...'}</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">Total Votes Cast: <span className="font-bold text-gray-900">{totalVotes}</span></p>
      </div>

      {totalVotes > 0 && results.length > 0 && (
        <div className="mb-12 transform hover:scale-[1.02] transition-transform duration-500">
          <div className="bg-gradient-to-br from-brand-yellow via-yellow-400 to-orange-400 rounded-3xl p-1 shadow-2xl overflow-hidden">
            <div className="bg-white rounded-[1.4rem] p-8 md:p-10 relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-yellow-50 rounded-full blur-3xl opacity-60"></div>
              <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-orange-50 rounded-full blur-3xl opacity-60"></div>
              
              <div className="flex flex-col md:flex-row items-center justify-between relative z-10">
                <div className="text-center md:text-left mb-6 md:mb-0">
                  <span className="inline-block px-4 py-1.5 bg-brand-yellow/10 text-brand-yellow rounded-full text-sm font-bold uppercase tracking-widest mb-4">
                    Current Winner
                  </span>
                  <h3 className="text-5xl font-black text-gray-900 mb-2 leading-tight">
                    {results[0].name}
                  </h3>
                  <p className="text-xl text-gray-500 font-medium italic">
                    {results[0].party ? results[0].party.name : 'Independent Candidate'}
                  </p>
                </div>
                
                <div className="flex items-center space-x-8">
                  <div className="text-center">
                    <div className="text-4xl font-black text-brand-yellow">{results[0].votes}</div>
                    <div className="text-sm font-bold text-gray-400 uppercase tracking-tighter">Total Votes</div>
                  </div>
                  <div className="w-px h-12 bg-gray-100 hidden md:block"></div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-brand-yellow">
                      {totalVotes > 0 ? Math.round((results[0].votes / totalVotes) * 100) : 0}%
                    </div>
                    <div className="text-sm font-bold text-gray-400 uppercase tracking-tighter">Lead Share</div>
                  </div>
                  <div className="bg-brand-yellow p-5 rounded-2xl shadow-lg shadow-yellow-200 animate-bounce-slow">
                    <span className="text-4xl">🏆</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
        {results.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            No results available yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                  <th className="p-6 font-semibold w-24">Rank</th>
                  <th className="p-6 font-semibold">Candidate</th>
                  <th className="p-6 font-semibold">Party</th>
                  <th className="p-6 font-semibold text-right">Votes</th>
                  <th className="p-6 font-semibold text-right">Percentage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {results.map((result, index) => {
                  const percentage = totalVotes > 0 ? Math.round((result.votes / totalVotes) * 100) : 0;
                  const isWinner = index === 0 && result.votes > 0;
                  
                  return (
                    <tr key={result.id} className={`hover:bg-gray-50 transition-colors ${isWinner ? 'bg-yellow-50/50' : ''}`}>
                      <td className="p-6">
                        <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold ${isWinner ? 'bg-brand-yellow text-white' : 'bg-gray-200 text-gray-600'}`}>
                          {index + 1}
                        </span>
                      </td>
                      <td className="p-6 font-semibold text-gray-900 flex items-center">
                        {isWinner && <span className="mr-2 text-xl">🏆</span>}
                        {result.name}
                      </td>
                      <td className="p-6">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                          {result.party ? result.party.name : 'Independent'}
                        </span>
                      </td>
                      <td className="p-6 text-right font-bold text-gray-700">{result.votes}</td>
                      <td className="p-6 text-right">
                        <div className="flex items-center justify-end space-x-3">
                          <span className="text-sm font-medium text-gray-500 w-8">{percentage}%</span>
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="h-full bg-brand-yellow rounded-full" style={{ width: `${percentage}%` }}></div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="mt-12 text-center">
        <Link to="/" className="text-gray-500 hover:text-gray-900 font-medium flex items-center justify-center transition-colors">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Elections
        </Link>
      </div>
    </div>
  );
}

export default Results;
