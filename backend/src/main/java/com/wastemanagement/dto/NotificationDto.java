package com.wastemanagement.dto;

import com.wastemanagement.entity.Notification;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotificationDto {
    private Long id;
    private Long dustbinId;
    private String dustbinLocation;
    private Long collectorId;
    private String collectorName;
    private Double level;
    private Notification.NotificationStatus status;
    private LocalDateTime createdAt;
    private LocalDateTime resolvedAt;
}


