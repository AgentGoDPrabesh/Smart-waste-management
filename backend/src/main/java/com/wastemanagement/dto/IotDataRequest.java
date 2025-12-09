package com.wastemanagement.dto;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import lombok.Data;

@Data
public class IotDataRequest {
    @NotBlank(message = "Device ID is required")
    private String deviceId;
    
    @NotNull(message = "Bin level is required")
    private Double binLevel;
    
    private Double batteryLevel;
    
    private Long timestamp;
}


