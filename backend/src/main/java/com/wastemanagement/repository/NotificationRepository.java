package com.wastemanagement.repository;

import com.wastemanagement.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByCollectorId(Long collectorId);
    List<Notification> findByStatus(Notification.NotificationStatus status);
    List<Notification> findByCollectorIdAndStatus(Long collectorId, Notification.NotificationStatus status);
}


