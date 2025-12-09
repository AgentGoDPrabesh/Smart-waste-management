package com.wastemanagement.controller;

import com.wastemanagement.dto.AreaDto;
import com.wastemanagement.service.AreaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/areas")
@CrossOrigin(origins = "*")
public class AreaController {
    @Autowired
    private AreaService areaService;
    
    @GetMapping
    public ResponseEntity<List<AreaDto>> getAllAreas() {
        List<AreaDto> areas = areaService.getAllAreas();
        return ResponseEntity.ok(areas);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<AreaDto> getAreaById(@PathVariable Long id) {
        AreaDto area = areaService.getAreaById(id);
        return ResponseEntity.ok(area);
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('CITY_MANAGER')")
    public ResponseEntity<AreaDto> createArea(@RequestBody AreaDto dto) {
        AreaDto created = areaService.createArea(dto);
        return ResponseEntity.ok(created);
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN') or hasRole('CITY_MANAGER')")
    public ResponseEntity<AreaDto> updateArea(@PathVariable Long id, @RequestBody AreaDto dto) {
        AreaDto updated = areaService.updateArea(id, dto);
        return ResponseEntity.ok(updated);
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteArea(@PathVariable Long id) {
        areaService.deleteArea(id);
        return ResponseEntity.noContent().build();
    }
}


