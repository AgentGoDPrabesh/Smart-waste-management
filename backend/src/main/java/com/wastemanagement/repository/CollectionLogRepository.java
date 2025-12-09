package com.wastemanagement.repository;

import com.wastemanagement.entity.CollectionLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CollectionLogRepository extends JpaRepository<CollectionLog, Long> {
    List<CollectionLog> findByCollectorId(Long collectorId);
    List<CollectionLog> findByDustbinId(Long dustbinId);
    
    @Query("SELECT cl FROM CollectionLog cl WHERE cl.collectedAt BETWEEN :startDate AND :endDate")
    List<CollectionLog> findByDateRange(LocalDateTime startDate, LocalDateTime endDate);
}


