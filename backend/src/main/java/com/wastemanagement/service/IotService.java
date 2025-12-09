package com.wastemanagement.service;

import com.wastemanagement.dto.DustbinDto;
import com.wastemanagement.dto.IotDataRequest;
import com.wastemanagement.entity.Dustbin;
import com.wastemanagement.entity.IotDevice;
import com.wastemanagement.repository.DustbinRepository;
import com.wastemanagement.repository.IotDeviceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class IotService {
    @Autowired
    private IotDeviceRepository iotDeviceRepository;
    
    @Autowired
    private DustbinRepository dustbinRepository;
    
    @Autowired
    private DustbinService dustbinService;
    
    @Autowired
    private NotificationService notificationService;
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    private static final double THRESHOLD_PERCENTAGE = 90.0;
    
    @Transactional
    public IotDevice registerDevice(String deviceId) {
        if (iotDeviceRepository.existsByDeviceId(deviceId)) {
            throw new RuntimeException("Device already registered");
        }
        
        String apiKey = generateApiKey();
        
        IotDevice device = IotDevice.builder()
                .deviceId(deviceId)
                .apiKey(apiKey)
                .status(IotDevice.DeviceStatus.ACTIVE)
                .lastSeen(LocalDateTime.now())
                .build();
        
        return iotDeviceRepository.save(device);
    }
    
    @Transactional
    public DustbinDto processIotData(IotDataRequest request) {
        IotDevice device = iotDeviceRepository.findByDeviceId(request.getDeviceId())
                .orElseThrow(() -> new RuntimeException("Device not found"));
        
        Dustbin dustbin = dustbinRepository.findByDeviceId(device.getId())
                .orElseThrow(() -> new RuntimeException("Dustbin not found for this device"));
        
        Double binLevel = request.getBinLevel();
        if (binLevel < 0 || binLevel > 100) {
            throw new RuntimeException("Bin level must be between 0 and 100");
        }
        
        Double actualLevel = (binLevel / 100.0) * dustbin.getCapacity();
        dustbin.setCurrentLevel(actualLevel);
        dustbin.setLastUpdated(LocalDateTime.now());
        
        if (binLevel >= THRESHOLD_PERCENTAGE) {
            dustbin.setStatus(Dustbin.DustbinStatus.FULL);
            notificationService.createNotification(dustbin.getId(), binLevel);
        } else if (dustbin.getStatus() == Dustbin.DustbinStatus.FULL && binLevel < THRESHOLD_PERCENTAGE) {
            dustbin.setStatus(Dustbin.DustbinStatus.ACTIVE);
        }
        
        dustbin = dustbinRepository.save(dustbin);
        
        DustbinDto dto = dustbinService.getDustbinById(dustbin.getId());
        messagingTemplate.convertAndSend("/topic/dustbins", dto);
        
        return dto;
    }
    
    public List<IotDevice> getAllDevices() {
        return iotDeviceRepository.findAll();
    }
    
    public IotDevice getDeviceById(Long id) {
        return iotDeviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Device not found"));
    }
    
    @Transactional
    public IotDevice updateDeviceStatus(Long id, IotDevice.DeviceStatus status) {
        IotDevice device = iotDeviceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Device not found"));
        device.setStatus(status);
        return iotDeviceRepository.save(device);
    }
    
    private String generateApiKey() {
        SecureRandom random = new SecureRandom();
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }
}


