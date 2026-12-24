package com.orderflow.common;

import org.springframework.web.bind.annotation.GetMapping;

import java.time.Instant;
import java.util.Map;

public class PingController {

    @GetMapping("/api/ping")
    public Map<String, Object> ping() {
        return Map.of("status", "ok", "time", Instant.now().toString());
    }

}
