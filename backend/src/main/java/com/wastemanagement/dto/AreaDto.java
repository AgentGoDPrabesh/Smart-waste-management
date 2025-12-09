package com.wastemanagement.dto;

import com.wastemanagement.entity.Area;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AreaDto {
    private Long id;
    private String name;
    private String coordinates;
    private Long collectorId;
    private String collectorName;
    private String collectorEmail;
    private Area.AreaStatus status;
    private LocalDateTime createdAt;
    private Integer dustbinCount;
}


