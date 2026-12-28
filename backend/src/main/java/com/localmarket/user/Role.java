package com.localmarket.user;

public enum Role {
    CUSTOMER,
    SERVICE_PROVIDER,
    SELLER,
    PROPERTY_OWNER,
    ADMIN;

    public String getAuthority() {
        return "ROLE_" + this.name();
    }
}
