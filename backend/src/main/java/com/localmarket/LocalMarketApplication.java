package com.localmarket;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.io.File;

@SpringBootApplication
public class LocalMarketApplication {

    public static void main(String[] args) {
        File dataDir = new File("D:/LocalServicesMarketplace/backend/data");
        if (!dataDir.exists()) {
            dataDir.mkdirs();
        }
        SpringApplication.run(LocalMarketApplication.class, args);
    }
}
