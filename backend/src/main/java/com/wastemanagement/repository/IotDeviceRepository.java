package com.wastemanagement.repository;

import com.wastemanagement.entity.IotDevice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface IotDeviceRepository extends JpaRepository<IotDevice, Long> {
    Optional<IotDevice> findByDeviceId(String deviceId);
    Optional<IotDevice> findByApiKey(String apiKey);
    boolean existsByDeviceId(String deviceId);
}


