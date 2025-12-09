package com.wastemanagement.entity;

import javax.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "iot_devices")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IotDevice {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true)
    private String deviceId;
    
    @OneToOne(mappedBy = "device", fetch = FetchType.LAZY)
    private Dustbin dustbin;
    
    @Column(nullable = false, unique = true)
    private String apiKey;
    
    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    @Builder.Default
    private DeviceStatus status = DeviceStatus.ACTIVE;
    
    private LocalDateTime lastSeen;
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (lastSeen == null) {
            lastSeen = LocalDateTime.now();
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public enum DeviceStatus {
        ACTIVE, INACTIVE, OFFLINE, MAINTENANCE
    }
}


