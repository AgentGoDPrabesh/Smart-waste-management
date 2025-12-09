package com.wastemanagement.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CollectionLogDto {
    private Long id;
    private Long dustbinId;
    private String dustbinLocation;
    private Long collectorId;
    private String collectorName;
    private LocalDateTime collectedAt;
    private String notes;
    private LocalDateTime createdAt;
}


