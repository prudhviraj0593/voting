package com.voting.controller;

import com.voting.entity.Vote;
import com.voting.service.VoteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/votes")
public class VoteController {

    @Autowired
    private VoteService voteService;

    @PostMapping
    public ResponseEntity<?> castVote(@RequestParam Long userId, @RequestParam Long candidateId, @RequestParam Long electionId) {
        try {
            Vote vote = voteService.castVote(userId, candidateId, electionId);
            return ResponseEntity.ok(vote);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/results/{electionId}")
    public ResponseEntity<Map<String, Long>> getElectionResults(@PathVariable Long electionId) {
        return ResponseEntity.ok(voteService.getElectionResults(electionId));
    }
    @GetMapping("/count/{candidateId}")
    public ResponseEntity<Long> getVoteCountByCandidate(@PathVariable Long candidateId) {
        return ResponseEntity.ok(voteService.countVotesByCandidate(candidateId));
    }
}
