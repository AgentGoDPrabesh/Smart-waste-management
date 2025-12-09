package com.wastemanagement.controller;

import com.wastemanagement.dto.DustbinDto;
import com.wastemanagement.service.DustbinService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/dustbins")
@CrossOrigin(origins = "*")
public class DustbinController {
    @Autowired
    private DustbinService dustbinService;
    
    @GetMapping
    public ResponseEntity<List<DustbinDto>> getAllDustbins(
            @RequestParam(required = false) Long areaId,
            @RequestParam(required = false) Long collectorId) {
        List<DustbinDto> dustbins;
        if (areaId != null) {
            dustbins = dustbinService.getDustbinsByArea(areaId);
        } else if (collectorId != null) {
            dustbins = dustbinService.getDustbinsByCollector(collectorId);
        } else {
            dustbins = dustbinService.getAllDustbins();
        }
        return ResponseEntity.ok(dustbins);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<DustbinDto> getDustbinById(@PathVariable Long id) {
        DustbinDto dustbin = dustbinService.getDustbinById(id);
        return ResponseEntity.ok(dustbin);
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('CITY_MANAGER')")
    public ResponseEntity<DustbinDto> createDustbin(@RequestBody DustbinDto dto) {
        DustbinDto created = dustbinService.createDustbin(dto);
        return ResponseEntity.ok(created);
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('CITY_MANAGER')")
    public ResponseEntity<DustbinDto> updateDustbin(@PathVariable Long id, @RequestBody DustbinDto dto) {
        DustbinDto updated = dustbinService.updateDustbin(id, dto);
        return ResponseEntity.ok(updated);
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteDustbin(@PathVariable Long id) {
        dustbinService.deleteDustbin(id);
        return ResponseEntity.noContent().build();
    }
}


