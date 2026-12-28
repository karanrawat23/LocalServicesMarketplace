package com.localmarket.service;

import com.localmarket.common.ResourceNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ServiceListingService {

    private final ServiceRepository serviceRepository;
    private final ServiceCategoryRepository categoryRepository;

    public ServiceListingService(ServiceRepository serviceRepository,
                                 ServiceCategoryRepository categoryRepository) {
        this.serviceRepository = serviceRepository;
        this.categoryRepository = categoryRepository;
    }

    @Transactional(readOnly = true)
    public List<ServiceDto> getServices(String category, String query, String city) {
        List<ServiceListing> listings;

        boolean hasFilter = (category != null && !category.trim().isEmpty() && !category.equalsIgnoreCase("all"))
                || (query != null && !query.trim().isEmpty())
                || (city != null && !city.trim().isEmpty() && !city.equalsIgnoreCase("all"));

        if (hasFilter) {
            String catParam = (category != null && !category.equalsIgnoreCase("all"))
                    ? normalizeCategory(category.trim())
                    : null;
            String queryParam = (query != null && !query.trim().isEmpty()) ? query.trim() : null;
            String cityParam = (city != null && !city.equalsIgnoreCase("all")) ? city.trim() : null;

            listings = serviceRepository.searchServices(catParam, queryParam, cityParam);
        } else {
            listings = serviceRepository.findAll();
        }

        return listings.stream()
                .map(ServiceDto::fromEntity)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ServiceDto getServiceById(Long id) {
        ServiceListing listing = serviceRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Service", "id", id));
        return ServiceDto.fromEntity(listing);
    }

    @Transactional(readOnly = true)
    public List<ServiceCategoryDto> getAllCategories() {
        List<ServiceCategory> categories = categoryRepository.findAll();
        List<Object[]> countRows = serviceRepository.countServicesByCategory();

        Map<String, Long> countMap = new HashMap<>();
        for (Object[] row : countRows) {
            if (row != null && row.length >= 2 && row[0] != null && row[1] != null) {
                countMap.put(row[0].toString().toLowerCase().trim(), ((Number) row[1]).longValue());
            }
        }

        return categories.stream().map(cat -> {
            long count = countMap.getOrDefault(cat.getCode().toLowerCase().trim(), 0L);
            return new ServiceCategoryDto(
                    cat.getId(),
                    cat.getCode(),
                    cat.getName(),
                    cat.getIcon(),
                    cat.getDescription(),
                    count
            );
        }).collect(Collectors.toList());
    }

    @Transactional
    public ServiceDto createService(ServiceListing listing) {
        ServiceListing saved = serviceRepository.save(listing);
        return ServiceDto.fromEntity(saved);
    }

    private String normalizeCategory(String input) {
        if (input == null || input.trim().isEmpty() || input.equalsIgnoreCase("all")) {
            return null;
        }
        String cleaned = input.trim().toLowerCase();

        List<ServiceCategory> allCategories = categoryRepository.findAll();
        for (ServiceCategory cat : allCategories) {
            String code = cat.getCode().toLowerCase().trim();
            String name = cat.getName().toLowerCase().trim();

            if (code.equals(cleaned) || name.equals(cleaned)) {
                return cat.getCode();
            }
            if (cleaned.endsWith("s") && cleaned.substring(0, cleaned.length() - 1).equals(code)) {
                return cat.getCode();
            }
            if (code.endsWith("s") && code.substring(0, code.length() - 1).equals(cleaned)) {
                return cat.getCode();
            }
            if (cleaned.endsWith("s") && cleaned.substring(0, cleaned.length() - 1).equals(name)) {
                return cat.getCode();
            }
            if (name.endsWith("s") && name.substring(0, name.length() - 1).equals(cleaned)) {
                return cat.getCode();
            }
        }
        return cleaned;
    }
}
