package com.wastemanagement.service;

import com.wastemanagement.dto.AreaDto;
import com.wastemanagement.entity.Area;
import com.wastemanagement.entity.User;
import com.wastemanagement.repository.AreaRepository;
import com.wastemanagement.repository.DustbinRepository;
import com.wastemanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AreaService {
    @Autowired
    private AreaRepository areaRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private DustbinRepository dustbinRepository;
    
    public List<AreaDto> getAllAreas() {
        return areaRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public AreaDto getAreaById(Long id) {
        Area area = areaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Area not found"));
        return convertToDto(area);
    }
    
    @Transactional
    public AreaDto createArea(AreaDto dto) {
        User collector = null;
        if (dto.getCollectorId() != null) {
            collector = userRepository.findById(dto.getCollectorId())
                    .orElseThrow(() -> new RuntimeException("Collector not found"));
        }
        
        Area area = Area.builder()
                .name(dto.getName())
                .coordinates(dto.getCoordinates())
                .collector(collector)
                .status(Area.AreaStatus.ACTIVE)
                .build();
        
        area = areaRepository.save(area);
        return convertToDto(area);
    }
    
    @Transactional
    public AreaDto updateArea(Long id, AreaDto dto) {
        Area area = areaRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Area not found"));
        
        if (dto.getName() != null) {
            area.setName(dto.getName());
        }
        if (dto.getCoordinates() != null) {
            area.setCoordinates(dto.getCoordinates());
        }
        if (dto.getCollectorId() != null) {
            User collector = userRepository.findById(dto.getCollectorId())
                    .orElseThrow(() -> new RuntimeException("Collector not found"));
            area.setCollector(collector);
        } else if (dto.getCollectorId() == null && area.getCollector() != null) {
            area.setCollector(null);
        }
        if (dto.getStatus() != null) {
            area.setStatus(dto.getStatus());
        }
        
        area = areaRepository.save(area);
        return convertToDto(area);
    }
    
    @Transactional
    public void deleteArea(Long id) {
        areaRepository.deleteById(id);
    }
    
    private AreaDto convertToDto(Area area) {
        Integer dustbinCount = dustbinRepository.findByAreaId(area.getId()).size();
        
        return AreaDto.builder()
                .id(area.getId())
                .name(area.getName())
                .coordinates(area.getCoordinates())
                .collectorId(area.getCollector() != null ? area.getCollector().getId() : null)
                .collectorName(area.getCollector() != null ? area.getCollector().getName() : null)
                .collectorEmail(area.getCollector() != null ? area.getCollector().getEmail() : null)
                .status(area.getStatus())
                .createdAt(area.getCreatedAt())
                .dustbinCount(dustbinCount)
                .build();
    }
}


