import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getCandidatesByElection, castVote, getElectionById } from '../services/api';

function Candidates({ user }) {
  const { electionId } = useParams();
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [election, setElection] = useState(null);

  useEffect(() => {
    fetchElectionAndCandidates();
  }, [electionId]);

  const fetchElectionAndCandidates = async () => {
    try {
      const electionRes = await getElectionById(electionId);
      setElection(electionRes.data);
      const candidatesRes = await getCandidatesByElection(electionId);
      setCandidates(candidatesRes.data);
    } catch (error) {
      console.error('Failed to fetch data', error);
    }
  };

  const handleVote = async (candidateId) => {
    if (!user) {
      alert('You must be logged in to vote.');
      navigate('/login');
      return;
    }
    
    try {
      await castVote({
        userId: user.id,
        candidateId: candidateId,
        electionId: parseInt(electionId)
      });
      alert('Vote cast successfully!');
      if (user.role === 'ADMIN') {
        navigate(`/results/${electionId}`);
      } else {
        navigate('/');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.response?.data || 'Failed to cast vote. You may have already voted.';
      alert(typeof errorMessage === 'object' ? JSON.stringify(errorMessage) : errorMessage);
      console.error(error);
    }
  };

  return (
    <div className="pt-10 max-w-5xl mx-auto">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-4">{election?.title || 'Loading Election...'}</h2>
        <p className="text-gray-500 max-w-2xl mx-auto">{election?.description}</p>
      </div>
      
      {candidates.length === 0 ? (
        <div className="bg-gray-50 rounded-2xl p-12 text-center text-gray-500 border border-gray-100">
          No candidates available for this election yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {candidates.map((candidate) => (
            <div key={candidate.id} className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto mb-6 flex items-center justify-center text-gray-400">
                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{candidate.name}</h3>
              <div className="text-sm font-semibold text-brand-yellow uppercase tracking-widest mb-6">
                {candidate.party ? candidate.party.name : 'Independent'}
              </div>
              <button 
                onClick={() => handleVote(candidate.id)} 
                className="w-full bg-brand-yellow hover:bg-yellow-400 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-colors"
              >
                Vote for {candidate.name}
              </button>
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-12 text-center">
        <Link to="/" className="text-gray-500 hover:text-gray-900 font-medium flex items-center justify-center transition-colors">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
          Back to Elections
        </Link>
      </div>
    </div>
  );
}

export default Candidates;
