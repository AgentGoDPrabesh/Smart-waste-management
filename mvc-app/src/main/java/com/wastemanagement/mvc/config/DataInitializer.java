package com.wastemanagement.mvc.config;

import com.wastemanagement.mvc.dustbin.Dustbin;
import com.wastemanagement.mvc.dustbin.DustbinService;
import com.wastemanagement.mvc.user.Role;
import com.wastemanagement.mvc.user.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final UserService userService;
    private final DustbinService dustbinService;

    @Bean
    CommandLineRunner seedData() {
        return args -> {
            userService.ensureUserExists("admin", "admin123", Role.ADMIN);
            userService.ensureUserExists("collector", "collector123", Role.USER);

            if (dustbinService.count() == 0) {
                dustbinService.saveAll(List.of(
                        new Dustbin(null, "Bin-001", "Central Park", 25),
                        new Dustbin(null, "Bin-002", "City Mall", 80),
                        new Dustbin(null, "Bin-003", "Station Road", 55)
                ));
            }
        };
    }
}

