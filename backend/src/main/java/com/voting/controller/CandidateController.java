package com.voting.controller;

import com.voting.entity.Candidate;
import com.voting.service.CandidateService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/candidates")
public class CandidateController {

    @Autowired
    private CandidateService candidateService;

    @PostMapping
    public ResponseEntity<Candidate> addCandidate(
            @RequestParam Long electionId, 
            @RequestParam String name, 
            @RequestParam(required = false) Long partyId) {
        return ResponseEntity.ok(candidateService.addCandidate(electionId, name, partyId));
    }

    @GetMapping("/election/{electionId}")
    public ResponseEntity<List<Candidate>> getCandidatesByElection(@PathVariable Long electionId) {
        return ResponseEntity.ok(candidateService.getCandidatesByElection(electionId));
    }
}
