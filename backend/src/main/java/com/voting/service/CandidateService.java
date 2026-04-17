package com.voting.service;

import com.voting.entity.Candidate;
import com.voting.entity.Election;
import com.voting.repository.CandidateRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CandidateService {

    @Autowired
    private CandidateRepository candidateRepository;

    @Autowired
    private ElectionService electionService;

    @Autowired
    private PartyService partyService;

    public Candidate addCandidate(Long electionId, String name, Long partyId) {
        Election election = electionService.getElectionById(electionId);
        Candidate candidate = new Candidate();
        candidate.setName(name);
        candidate.setElection(election);
        
        if (partyId != null) {
            partyService.getPartyById(partyId).ifPresent(candidate::setParty);
        }
        
        return candidateRepository.save(candidate);
    }

    public List<Candidate> getCandidatesByElection(Long electionId) {
        return candidateRepository.findByElectionId(electionId);
    }
}
