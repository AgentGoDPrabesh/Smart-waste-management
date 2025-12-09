package com.wastemanagement.mvc.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "dustbins")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Dustbin {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String location;

    @Column(nullable = false)
    private Integer fillLevel; // percentage 0-100
}

