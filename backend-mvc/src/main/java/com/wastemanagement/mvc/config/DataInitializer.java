package com.wastemanagement.mvc.config;

import com.wastemanagement.mvc.entity.Dustbin;
import com.wastemanagement.mvc.entity.User;
import com.wastemanagement.mvc.repository.DustbinRepository;
import com.wastemanagement.mvc.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final PasswordEncoder passwordEncoder;

    @Bean
    public CommandLineRunner seedData(UserRepository userRepository, DustbinRepository dustbinRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                userRepository.save(User.builder()
                        .name("Admin")
                        .email("admin@example.com")
                        .password(passwordEncoder.encode("password"))
                        .role(User.Role.ADMIN)
                        .build());
            }

            if (dustbinRepository.count() == 0) {
                dustbinRepository.save(Dustbin.builder()
                        .location("Central Park")
                        .currentLevel(25.0)
                        .build());

                dustbinRepository.save(Dustbin.builder()
                        .location("Main Street")
                        .currentLevel(80.0)
                        .status(Dustbin.Status.FULL)
                        .build());
            }
        };
    }
}

