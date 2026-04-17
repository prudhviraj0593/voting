package com.voting.service;

import com.voting.entity.Party;
import com.voting.repository.PartyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PartyService {

    @Autowired
    private PartyRepository partyRepository;

    public Party addParty(Party party) {
        if (partyRepository.findByNameIgnoreCase(party.getName()).isPresent()) {
            throw new RuntimeException("Party with this name already exists!");
        }
        return partyRepository.save(party);
    }

    public List<Party> getAllParties() {
        return partyRepository.findAll();
    }
    
    public Optional<Party> getPartyById(Long id) {
        return partyRepository.findById(id);
    }
}
