package com.wastemanagement.controller;

import com.wastemanagement.dto.CollectionLogDto;
import com.wastemanagement.service.CollectionLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/collection-logs")
@CrossOrigin(origins = "*")
public class CollectionLogController {
    @Autowired
    private CollectionLogService collectionLogService;
    
    @GetMapping
    public ResponseEntity<List<CollectionLogDto>> getAllLogs(
            @RequestParam(required = false) Long collectorId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        List<CollectionLogDto> logs;
        if (collectorId != null) {
            logs = collectionLogService.getLogsByCollector(collectorId);
        } else if (startDate != null && endDate != null) {
            logs = collectionLogService.getLogsByDateRange(startDate, endDate);
        } else {
            logs = collectionLogService.getAllLogs();
        }
        return ResponseEntity.ok(logs);
    }
    
    @PostMapping
    public ResponseEntity<CollectionLogDto> createLog(@RequestBody Map<String, Object> request) {
        Long dustbinId = Long.valueOf(request.get("dustbinId").toString());
        Long collectorId = Long.valueOf(request.get("collectorId").toString());
        String notes = request.get("notes") != null ? request.get("notes").toString() : null;
        
        CollectionLogDto log = collectionLogService.createLog(dustbinId, collectorId, notes);
        return ResponseEntity.ok(log);
    }
}


