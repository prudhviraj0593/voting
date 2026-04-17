package com.voting.service;

import com.voting.entity.Candidate;
import com.voting.entity.Election;
import com.voting.entity.User;
import com.voting.entity.Vote;
import com.voting.repository.CandidateRepository;
import com.voting.repository.UserRepository;
import com.voting.repository.VoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class VoteService {

    @Autowired
    private VoteRepository voteRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CandidateRepository candidateRepository;

    @Autowired
    private ElectionService electionService;

    public Vote castVote(Long userId, Long candidateId, Long electionId) {
        if (voteRepository.existsByUserIdAndElectionId(userId, electionId)) {
            throw new RuntimeException("User has already voted in this election.");
        }

        User user = userRepository.findById(userId).orElseThrow(() -> new RuntimeException("User not found"));
        Candidate candidate = candidateRepository.findById(candidateId).orElseThrow(() -> new RuntimeException("Candidate not found"));
        Election election = electionService.getElectionById(electionId);

        if (!candidate.getElection().getId().equals(election.getId())) {
            throw new RuntimeException("Candidate does not belong to this election.");
        }

        Vote vote = new Vote();
        vote.setUser(user);
        vote.setCandidate(candidate);
        vote.setElection(election);

        return voteRepository.save(vote);
    }

    public Map<String, Long> getElectionResults(Long electionId) {
        List<Candidate> candidates = candidateRepository.findByElectionId(electionId);
        Map<String, Long> results = new HashMap<>();

        for (Candidate candidate : candidates) {
            long votes = voteRepository.countByCandidateId(candidate.getId());
            results.put(candidate.getName(), votes);
        }

        return results;
    }

    public long countVotesByCandidate(Long candidateId) {
        return voteRepository.countByCandidateId(candidateId);
    }
}
