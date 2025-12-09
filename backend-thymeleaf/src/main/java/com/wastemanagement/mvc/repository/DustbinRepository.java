package com.wastemanagement.mvc.repository;

import com.wastemanagement.mvc.entity.Dustbin;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DustbinRepository extends JpaRepository<Dustbin, Long> {
}

