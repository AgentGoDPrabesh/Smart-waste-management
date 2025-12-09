package com.wastemanagement.service;

import com.wastemanagement.dto.DustbinDto;
import com.wastemanagement.entity.Area;
import com.wastemanagement.entity.Dustbin;
import com.wastemanagement.entity.IotDevice;
import com.wastemanagement.repository.AreaRepository;
import com.wastemanagement.repository.DustbinRepository;
import com.wastemanagement.repository.IotDeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DustbinService {
    @Autowired
    private DustbinRepository dustbinRepository;
    
    @Autowired
    private AreaRepository areaRepository;
    
    @Autowired
    private IotDeviceRepository iotDeviceRepository;
    
    public List<DustbinDto> getAllDustbins() {
        return dustbinRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public List<DustbinDto> getDustbinsByArea(Long areaId) {
        return dustbinRepository.findByAreaId(areaId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public List<DustbinDto> getDustbinsByCollector(Long collectorId) {
        return dustbinRepository.findByCollectorId(collectorId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public DustbinDto getDustbinById(Long id) {
        Dustbin dustbin = dustbinRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Dustbin not found"));
        return convertToDto(dustbin);
    }
    
    @Transactional
    public DustbinDto createDustbin(DustbinDto dto) {
        Area area = areaRepository.findById(dto.getAreaId())
                .orElseThrow(() -> new RuntimeException("Area not found"));
        
        IotDevice device = null;
        if (dto.getDeviceId() != null) {
            device = iotDeviceRepository.findById(dto.getDeviceId())
                    .orElseThrow(() -> new RuntimeException("Device not found"));
        }
        
        Dustbin dustbin = Dustbin.builder()
                .location(dto.getLocation())
                .coordinates(dto.getCoordinates())
                .area(area)
                .device(device)
                .capacity(dto.getCapacity() != null ? dto.getCapacity() : 100.0)
                .currentLevel(dto.getCurrentLevel() != null ? dto.getCurrentLevel() : 0.0)
                .status(Dustbin.DustbinStatus.ACTIVE)
                .lastUpdated(LocalDateTime.now())
                .build();
        
        dustbin = dustbinRepository.save(dustbin);
        return convertToDto(dustbin);
    }
    
    @Transactional
    public DustbinDto updateDustbin(Long id, DustbinDto dto) {
        Dustbin dustbin = dustbinRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Dustbin not found"));
        
        if (dto.getLocation() != null) {
            dustbin.setLocation(dto.getLocation());
        }
        if (dto.getCoordinates() != null) {
            dustbin.setCoordinates(dto.getCoordinates());
        }
        if (dto.getAreaId() != null) {
            Area area = areaRepository.findById(dto.getAreaId())
                    .orElseThrow(() -> new RuntimeException("Area not found"));
            dustbin.setArea(area);
        }
        if (dto.getStatus() != null) {
            dustbin.setStatus(dto.getStatus());
        }
        
        dustbin = dustbinRepository.save(dustbin);
        return convertToDto(dustbin);
    }
    
    @Transactional
    public void deleteDustbin(Long id) {
        dustbinRepository.deleteById(id);
    }
    
    @Transactional
    public DustbinDto updateDustbinLevel(Long id, Double level) {
        Dustbin dustbin = dustbinRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Dustbin not found"));
        
        dustbin.setCurrentLevel(level);
        dustbin.setLastUpdated(LocalDateTime.now());
        
        if (level >= 90.0) {
            dustbin.setStatus(Dustbin.DustbinStatus.FULL);
        } else if (dustbin.getStatus() == Dustbin.DustbinStatus.FULL && level < 90.0) {
            dustbin.setStatus(Dustbin.DustbinStatus.ACTIVE);
        }
        
        dustbin = dustbinRepository.save(dustbin);
        return convertToDto(dustbin);
    }
    
    private DustbinDto convertToDto(Dustbin dustbin) {
        Double levelPercentage = (dustbin.getCurrentLevel() / dustbin.getCapacity()) * 100;
        
        return DustbinDto.builder()
                .id(dustbin.getId())
                .location(dustbin.getLocation())
                .coordinates(dustbin.getCoordinates())
                .areaId(dustbin.getArea() != null ? dustbin.getArea().getId() : null)
                .areaName(dustbin.getArea() != null ? dustbin.getArea().getName() : null)
                .deviceId(dustbin.getDevice() != null ? dustbin.getDevice().getId() : null)
                .deviceIdString(dustbin.getDevice() != null ? dustbin.getDevice().getDeviceId() : null)
                .capacity(dustbin.getCapacity())
                .currentLevel(dustbin.getCurrentLevel())
                .levelPercentage(levelPercentage)
                .status(dustbin.getStatus())
                .lastUpdated(dustbin.getLastUpdated())
                .createdAt(dustbin.getCreatedAt())
                .build();
    }
}


