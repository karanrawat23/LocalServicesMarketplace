package com.localmarket.service;

public class ServiceCategoryDto {
    private Long id;
    private String code;
    private String name;
    private String icon;
    private String description;
    private long serviceCount;
    private String count;

    public ServiceCategoryDto() {
    }

    public ServiceCategoryDto(Long id, String code, String name, String icon, String description, long serviceCount) {
        this.id = id;
        this.code = code;
        this.name = name;
        this.icon = icon;
        this.description = description;
        this.serviceCount = serviceCount;
        this.count = serviceCount == 1 ? "1 Available" : serviceCount + " Available";
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getIcon() {
        return icon;
    }

    public void setIcon(String icon) {
        this.icon = icon;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public long getServiceCount() {
        return serviceCount;
    }

    public void setServiceCount(long serviceCount) {
        this.serviceCount = serviceCount;
        this.count = serviceCount == 1 ? "1 Available" : serviceCount + " Available";
    }

    public String getCount() {
        return count;
    }

    public void setCount(String count) {
        this.count = count;
    }
}
