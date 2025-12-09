package com.wastemanagement.controller;

import com.wastemanagement.dto.DustbinDto;
import com.wastemanagement.dto.IotDataRequest;
import com.wastemanagement.entity.IotDevice;
import com.wastemanagement.service.IotService;
import javax.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/iot")
@CrossOrigin(origins = "*")
public class IotController {
    @Autowired
    private IotService iotService;
    
    @PostMapping("/data")
    public ResponseEntity<DustbinDto> receiveIotData(@Valid @RequestBody IotDataRequest request) {
        DustbinDto dustbin = iotService.processIotData(request);
        return ResponseEntity.ok(dustbin);
    }
    
    @PostMapping("/register")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, String>> registerDevice(@RequestBody Map<String, String> request) {
        String deviceId = request.get("deviceId");
        IotDevice device = iotService.registerDevice(deviceId);
        return ResponseEntity.ok(Map.of(
                "deviceId", device.getDeviceId(),
                "apiKey", device.getApiKey()
        ));
    }
    
    @GetMapping("/devices")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<IotDevice>> getAllDevices() {
        List<IotDevice> devices = iotService.getAllDevices();
        return ResponseEntity.ok(devices);
    }
    
    @GetMapping("/devices/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<IotDevice> getDeviceById(@PathVariable Long id) {
        IotDevice device = iotService.getDeviceById(id);
        return ResponseEntity.ok(device);
    }
    
    @PutMapping("/devices/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<IotDevice> updateDeviceStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> request) {
        IotDevice.DeviceStatus status = IotDevice.DeviceStatus.valueOf(request.get("status"));
        IotDevice device = iotService.updateDeviceStatus(id, status);
        return ResponseEntity.ok(device);
    }
}


