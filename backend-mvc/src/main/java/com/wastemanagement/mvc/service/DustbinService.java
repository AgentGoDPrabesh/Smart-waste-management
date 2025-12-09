package com.wastemanagement.mvc.service;

import com.wastemanagement.mvc.entity.Dustbin;
import com.wastemanagement.mvc.repository.DustbinRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DustbinService {

    private final DustbinRepository dustbinRepository;

    public List<Dustbin> findAll() {
        return dustbinRepository.findAll();
    }
}

