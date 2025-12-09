package com.wastemanagement.controller;

import com.wastemanagement.dto.NotificationDto;
import com.wastemanagement.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {
    @Autowired
    private NotificationService notificationService;
    
    @GetMapping
    public ResponseEntity<List<NotificationDto>> getAllNotifications(
            @RequestParam(required = false) Long collectorId) {
        List<NotificationDto> notifications;
        if (collectorId != null) {
            notifications = notificationService.getNotificationsByCollector(collectorId);
        } else {
            notifications = notificationService.getAllNotifications();
        }
        return ResponseEntity.ok(notifications);
    }
    
    @GetMapping("/pending")
    public ResponseEntity<List<NotificationDto>> getPendingNotifications(
            @RequestParam(required = false) Long collectorId) {
        List<NotificationDto> notifications;
        if (collectorId != null) {
            notifications = notificationService.getPendingNotificationsByCollector(collectorId);
        } else {
            notifications = notificationService.getAllNotifications();
        }
        return ResponseEntity.ok(notifications);
    }
    
    @PutMapping("/{id}/read")
    public ResponseEntity<NotificationDto> markAsRead(@PathVariable Long id) {
        NotificationDto notification = notificationService.markAsRead(id);
        return ResponseEntity.ok(notification);
    }
    
    @PutMapping("/{id}/resolve")
    public ResponseEntity<NotificationDto> markAsResolved(@PathVariable Long id) {
        NotificationDto notification = notificationService.markAsResolved(id);
        return ResponseEntity.ok(notification);
    }
}


