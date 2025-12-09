package com.wastemanagement.entity;

import javax.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "dustbins")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Dustbin {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String location;
    
    private String coordinates;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "area_id", nullable = false)
    private Area area;
    
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "device_id")
    private IotDevice device;
    
    @Column(nullable = false)
    @Builder.Default
    private Double capacity = 100.0;
    
    @Column(nullable = false)
    @Builder.Default
    private Double currentLevel = 0.0;
    
    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    @Builder.Default
    private DustbinStatus status = DustbinStatus.ACTIVE;
    
    @Column(nullable = false)
    private LocalDateTime lastUpdated;
    
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    private LocalDateTime updatedAt;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (lastUpdated == null) {
            lastUpdated = LocalDateTime.now();
        }
    }
    
    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
    
    public enum DustbinStatus {
        ACTIVE, INACTIVE, MAINTENANCE, FULL
    }
}


