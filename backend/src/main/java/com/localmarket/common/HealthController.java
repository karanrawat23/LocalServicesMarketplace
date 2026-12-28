package com.localmarket.common;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class HealthController {

    @Value("${spring.application.name:local-services-marketplace}")
    private String appName;

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getHealthStatus() {
        Map<String, Object> statusDetails = new HashMap<>();
        statusDetails.put("status", "UP");
        statusDetails.put("service", appName);
        statusDetails.put("timestamp", LocalDateTime.now().toString());
        statusDetails.put("version", "1.0.0");
        statusDetails.put("modules", new String[]{
                "authentication",
                "local-services",
                "marketplace",
                "rental-accommodation",
                "security"
        });

        return ResponseEntity.ok(ApiResponse.success("Local Services & Marketplace API is running smoothly", statusDetails));
    }
}
