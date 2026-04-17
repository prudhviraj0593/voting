package com.voting.entity;

import jakarta.persistence.*;

@Entity
public class Candidate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @ManyToOne
    @JoinColumn(name = "election_id")
    private Election election;

    @ManyToOne
    @JoinColumn(name = "party_id")
    private Party party; // Can be null for Independent candidates

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Election getElection() { return election; }
    public void setElection(Election election) { this.election = election; }
    public Party getParty() { return party; }
    public void setParty(Party party) { this.party = party; }
}
