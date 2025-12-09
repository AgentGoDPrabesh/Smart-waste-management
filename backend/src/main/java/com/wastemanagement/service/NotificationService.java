package com.wastemanagement.service;

import com.wastemanagement.dto.NotificationDto;
import com.wastemanagement.entity.Dustbin;
import com.wastemanagement.entity.Notification;
import com.wastemanagement.entity.User;
import com.wastemanagement.repository.DustbinRepository;
import com.wastemanagement.repository.NotificationRepository;
import com.wastemanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class NotificationService {
    @Autowired
    private NotificationRepository notificationRepository;
    
    @Autowired
    private DustbinRepository dustbinRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    
    public List<NotificationDto> getAllNotifications() {
        return notificationRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public List<NotificationDto> getNotificationsByCollector(Long collectorId) {
        return notificationRepository.findByCollectorId(collectorId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public List<NotificationDto> getPendingNotificationsByCollector(Long collectorId) {
        return notificationRepository.findByCollectorIdAndStatus(collectorId, Notification.NotificationStatus.PENDING).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public NotificationDto createNotification(Long dustbinId, Double level) {
        Dustbin dustbin = dustbinRepository.findById(dustbinId)
                .orElseThrow(() -> new RuntimeException("Dustbin not found"));
        
        if (dustbin.getArea() == null || dustbin.getArea().getCollector() == null) {
            throw new RuntimeException("Dustbin area has no assigned collector");
        }
        
        User collector = dustbin.getArea().getCollector();
        
        Notification notification = Notification.builder()
                .dustbin(dustbin)
                .collector(collector)
                .level(level)
                .status(Notification.NotificationStatus.PENDING)
                .build();
        
        notification = notificationRepository.save(notification);
        
        NotificationDto dto = convertToDto(notification);
        
        messagingTemplate.convertAndSend("/topic/notifications/" + collector.getId(), dto);
        messagingTemplate.convertAndSend("/topic/dustbins", dto);
        
        return dto;
    }
    
    @Transactional
    public NotificationDto markAsRead(Long id) {
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
        
        notification.setStatus(Notification.NotificationStatus.READ);
        notification = notificationRepository.save(notification);
        
        return convertToDto(notification);
    }
    
    @Transactional
    public NotificationDto markAsResolved(Long id) {
        Notification notification = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
        
        notification.setStatus(Notification.NotificationStatus.RESOLVED);
        notification.setResolvedAt(LocalDateTime.now());
        notification = notificationRepository.save(notification);
        
        NotificationDto dto = convertToDto(notification);
        messagingTemplate.convertAndSend("/topic/notifications/" + notification.getCollector().getId(), dto);
        
        return dto;
    }
    
    private NotificationDto convertToDto(Notification notification) {
        return NotificationDto.builder()
                .id(notification.getId())
                .dustbinId(notification.getDustbin().getId())
                .dustbinLocation(notification.getDustbin().getLocation())
                .collectorId(notification.getCollector().getId())
                .collectorName(notification.getCollector().getName())
                .level(notification.getLevel())
                .status(notification.getStatus())
                .createdAt(notification.getCreatedAt())
                .resolvedAt(notification.getResolvedAt())
                .build();
    }
}


