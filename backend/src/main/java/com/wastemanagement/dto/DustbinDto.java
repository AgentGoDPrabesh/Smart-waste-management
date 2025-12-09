package com.wastemanagement.dto;

import com.wastemanagement.entity.Dustbin;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DustbinDto {
    private Long id;
    private String location;
    private String coordinates;
    private Long areaId;
    private String areaName;
    private Long deviceId;
    private String deviceIdString;
    private Double capacity;
    private Double currentLevel;
    private Double levelPercentage;
    private Dustbin.DustbinStatus status;
    private LocalDateTime lastUpdated;
    private LocalDateTime createdAt;
}


