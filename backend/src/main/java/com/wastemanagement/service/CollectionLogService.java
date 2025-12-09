package com.wastemanagement.service;

import com.wastemanagement.dto.CollectionLogDto;
import com.wastemanagement.entity.CollectionLog;
import com.wastemanagement.entity.Dustbin;
import com.wastemanagement.entity.User;
import com.wastemanagement.repository.CollectionLogRepository;
import com.wastemanagement.repository.DustbinRepository;
import com.wastemanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CollectionLogService {
    @Autowired
    private CollectionLogRepository collectionLogRepository;
    
    @Autowired
    private DustbinRepository dustbinRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    public List<CollectionLogDto> getAllLogs() {
        return collectionLogRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public List<CollectionLogDto> getLogsByCollector(Long collectorId) {
        return collectionLogRepository.findByCollectorId(collectorId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public List<CollectionLogDto> getLogsByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return collectionLogRepository.findByDateRange(startDate, endDate).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public CollectionLogDto createLog(Long dustbinId, Long collectorId, String notes) {
        Dustbin dustbin = dustbinRepository.findById(dustbinId)
                .orElseThrow(() -> new RuntimeException("Dustbin not found"));
        
        User collector = userRepository.findById(collectorId)
                .orElseThrow(() -> new RuntimeException("Collector not found"));
        
        CollectionLog log = CollectionLog.builder()
                .dustbin(dustbin)
                .collector(collector)
                .collectedAt(LocalDateTime.now())
                .notes(notes)
                .build();
        
        log = collectionLogRepository.save(log);
        
        dustbin.setCurrentLevel(0.0);
        dustbin.setStatus(Dustbin.DustbinStatus.ACTIVE);
        dustbinRepository.save(dustbin);
        
        return convertToDto(log);
    }
    
    private CollectionLogDto convertToDto(CollectionLog log) {
        return CollectionLogDto.builder()
                .id(log.getId())
                .dustbinId(log.getDustbin().getId())
                .dustbinLocation(log.getDustbin().getLocation())
                .collectorId(log.getCollector().getId())
                .collectorName(log.getCollector().getName())
                .collectedAt(log.getCollectedAt())
                .notes(log.getNotes())
                .createdAt(log.getCreatedAt())
                .build();
    }
}


