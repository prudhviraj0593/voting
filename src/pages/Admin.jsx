import React, { useState, useEffect } from 'react';
import { createElection, addCandidate, getElections, addParty, getParties } from '../services/api';

function Admin({ user }) {
  const [electionTitle, setElectionTitle] = useState('');
  const [electionDesc, setElectionDesc] = useState('');
  
  const [candidateName, setCandidateName] = useState('');
  const [selectedElection, setSelectedElection] = useState('');
  const [selectedParty, setSelectedParty] = useState(''); // empty means Independent
  
  const [partyName, setPartyName] = useState('');

  const [elections, setElections] = useState([]);
  const [parties, setParties] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const elResponse = await getElections();
      setElections(elResponse.data);
      if (elResponse.data.length > 0) {
        setSelectedElection(elResponse.data[0].id);
      }
      
      const partyResponse = await getParties();
      setParties(partyResponse.data);
    } catch (error) {
      console.error('Failed to fetch data', error);
    }
  };

  const handleCreateElection = async (e) => {
    e.preventDefault();
    try {
      await createElection({ title: electionTitle, description: electionDesc });
      alert('Election created successfully!');
      setElectionTitle('');
      setElectionDesc('');
      fetchData(); // Refresh lists
    } catch (error) {
      alert('Failed to create election.');
      console.error(error);
    }
  };

  const handleAddParty = async (e) => {
    e.preventDefault();
    try {
      await addParty({ name: partyName });
      alert('Party added successfully!');
      setPartyName('');
      fetchData(); // Refresh list
    } catch (error) {
      alert(error.response?.data || 'Failed to add party. It might already exist.');
      console.error(error);
    }
  };

  const handleAddCandidate = async (e) => {
    e.preventDefault();
    if (!selectedElection) {
      alert('Please select an election.');
      return;
    }
    
    const candidateData = {
      name: candidateName,
      electionId: parseInt(selectedElection),
    };
    
    if (selectedParty) {
      candidateData.partyId = parseInt(selectedParty);
    }

    try {
      await addCandidate(candidateData);
      alert('Candidate added successfully!');
      setCandidateName('');
      setSelectedParty('');
    } catch (error) {
      alert('Failed to add candidate.');
      console.error(error);
    }
  };

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="bg-red-50 text-red-600 p-8 rounded-2xl shadow-sm border border-red-100 text-center">
          <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
          <h2 className="text-2xl font-bold">Access Denied</h2>
          <p className="mt-2">You must have administrator privileges to view this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-10 max-w-6xl mx-auto">
      <div className="mb-10 text-center">
        <h2 className="text-4xl font-extrabold text-gray-900">Admin Dashboard</h2>
        <p className="text-gray-500 mt-2">Manage elections, parties, and candidates</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Create Election Section */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 h-max">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <svg className="w-6 h-6 mr-3 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
            Create Election
          </h3>
          <form onSubmit={handleCreateElection} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Election Title</label>
              <input 
                type="text" 
                value={electionTitle} 
                onChange={(e) => setElectionTitle(e.target.value)} 
                required 
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:border-brand-yellow focus:ring-2 focus:ring-yellow-200 transition-all outline-none"
                placeholder="e.g. Student Council 2026"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                value={electionDesc} 
                onChange={(e) => setElectionDesc(e.target.value)} 
                required 
                rows="3"
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:border-brand-yellow focus:ring-2 focus:ring-yellow-200 transition-all outline-none resize-none"
                placeholder="Enter details..."
              />
            </div>
            <button type="submit" className="w-full bg-brand-yellow hover:bg-yellow-400 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all mt-4">
              Publish Election
            </button>
          </form>
        </div>

        {/* Add Party Section */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 h-max">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <svg className="w-6 h-6 mr-3 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            Add Party
          </h3>
          <form onSubmit={handleAddParty} className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Party Name</label>
              <input 
                type="text" 
                value={partyName} 
                onChange={(e) => setPartyName(e.target.value)} 
                required 
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:border-brand-yellow focus:ring-2 focus:ring-yellow-200 transition-all outline-none"
                placeholder="e.g. BJP, CONGRESS, DEMOCRAT"
              />
            </div>
            <button type="submit" className="w-full bg-brand-yellow hover:bg-yellow-400 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:shadow-lg transition-all mt-4">
              Add Party
            </button>
          </form>
          
          <div>
            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Existing Parties</h4>
            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
              {parties.length === 0 ? (
                <span className="text-gray-400 text-sm">No parties added yet.</span>
              ) : (
                parties.map(party => (
                  <span key={party.id} className="bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-gray-200">
                    {party.name}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Add Candidate Section */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-8 h-max">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <svg className="w-6 h-6 mr-3 text-brand-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg>
            Add Candidate
          </h3>
          <form onSubmit={handleAddCandidate} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Candidate Full Name</label>
              <input 
                type="text" 
                value={candidateName} 
                onChange={(e) => setCandidateName(e.target.value)} 
                required 
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:border-brand-yellow focus:ring-2 focus:ring-yellow-200 transition-all outline-none"
                placeholder="e.g. Jane Smith"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Assign to Election</label>
              {elections.length === 0 ? (
                <div className="w-full px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-500 text-sm">
                  Please create an election first.
                </div>
              ) : (
                <select 
                  value={selectedElection} 
                  onChange={(e) => setSelectedElection(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:border-brand-yellow focus:ring-2 focus:ring-yellow-200 transition-all outline-none"
                >
                  {elections.map(el => (
                    <option key={el.id} value={el.id}>{el.title}</option>
                  ))}
                </select>
              )}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Party (Optional)</label>
              <select 
                value={selectedParty} 
                onChange={(e) => setSelectedParty(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:bg-white focus:border-brand-yellow focus:ring-2 focus:ring-yellow-200 transition-all outline-none"
              >
                <option value="">Independent (No Party)</option>
                {parties.map(party => (
                  <option key={party.id} value={party.id}>{party.name}</option>
                ))}
              </select>
            </div>
            
            <button 
              type="submit" 
              disabled={elections.length === 0}
              className={`w-full font-bold py-3 px-4 rounded-lg shadow-md transition-all mt-4 ${elections.length === 0 ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-gray-900 hover:bg-gray-800 text-white hover:shadow-lg'}`}
            >
              Add Candidate
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}

export default Admin;
