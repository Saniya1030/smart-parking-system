package com.parking.app.config;

import com.parking.app.model.Role;
import com.parking.app.model.User;
import com.parking.app.repository.UserRepository;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class AdminSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminSeeder.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // TEST
    @Value("${test.value:NOT_FOUND}")
    private String test;

    @PostConstruct
    public void check() {
        System.out.println("TEST VALUE = " + test);
    }

    @Value("${ADMIN_EMAIL:}")
    private String adminEmail;

    @Value("${ADMIN_PASSWORD:}")
    private String adminPassword;

    @Value("${ADMIN_NAME:Admin}")
    private String adminName;

    @Override
    public void run(String... args) {

        System.out.println("EMAIL = " + adminEmail);
        System.out.println("PASSWORD = " + adminPassword);

        if (adminEmail == null || adminEmail.isBlank()
                || adminPassword == null || adminPassword.isBlank()) {

            log.info("ADMIN_EMAIL / ADMIN_PASSWORD not set — skipping admin seeding.");
            return;
        }

        if (userRepository.existsByEmail(adminEmail)) {
            log.info("Admin already exists.");
            return;
        }

        User admin = User.builder()
                .fullName(adminName)
                .email(adminEmail)
                .password(passwordEncoder.encode(adminPassword))
                .role(Role.ADMIN)
                .build();

        userRepository.save(admin);

        log.info("Admin created successfully.");
    }
}