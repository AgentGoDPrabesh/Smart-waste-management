package com.wastemanagement.repository;

import com.wastemanagement.entity.Dustbin;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DustbinRepository extends JpaRepository<Dustbin, Long> {
    List<Dustbin> findByAreaId(Long areaId);
    List<Dustbin> findByStatus(Dustbin.DustbinStatus status);
    Optional<Dustbin> findByDeviceId(Long deviceId);
    
    @Query("SELECT d FROM Dustbin d WHERE d.currentLevel >= 90.0 AND d.status = 'ACTIVE'")
    List<Dustbin> findFullDustbins();
    
    @Query("SELECT d FROM Dustbin d WHERE d.area.collector.id = :collectorId")
    List<Dustbin> findByCollectorId(Long collectorId);
}


