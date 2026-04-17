import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8081/api', // Backend base URL
  headers: {
    'Content-Type': 'application/json'
  }
});

// User API
export const registerUser = (userData) => api.post('/users/register', userData);
export const loginUser = (loginData) => api.post('/users/login', loginData); // Adjust if login is different

// Election API
export const createElection = (electionData) => api.post('/elections', electionData);
export const getElections = () => api.get('/elections');
export const getElectionById = (id) => api.get(`/elections/${id}`);

// Party API
export const getParties = () => api.get('/parties');
export const addParty = (partyData) => api.post('/parties', partyData);

// Candidate API
export const addCandidate = (candidateData) => api.post('/candidates', null, { params: candidateData });
export const getCandidatesByElection = (electionId) => api.get(`/candidates/election/${electionId}`);

// Vote API
export const castVote = (voteData) => api.post('/votes', null, { params: voteData });
export const getVoteCountByCandidate = (candidateId) => api.get(`/votes/count/${candidateId}`);

export default api;
