package com.localmarket;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class ServiceControllerTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void shouldReturnAllSeededServices() throws Exception {
        mockMvc.perform(get("/api/services")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data", hasSize(greaterThanOrEqualTo(6))))
                .andExpect(jsonPath("$.data[0].name").isNotEmpty())
                .andExpect(jsonPath("$.data[0].category").isNotEmpty());
    }

    @Test
    void shouldFilterServicesByCategorySingular() throws Exception {
        mockMvc.perform(get("/api/services?category=electrician")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data", hasSize(1)))
                .andExpect(jsonPath("$.data[0].category").value("electrician"))
                .andExpect(jsonPath("$.data[0].name").value("Ramesh Sharma"));
    }

    @Test
    void shouldFilterServicesByCategoryPluralAndCapitalized() throws Exception {
        mockMvc.perform(get("/api/services?category=Electricians")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data", hasSize(1)))
                .andExpect(jsonPath("$.data[0].category").value("electrician"));
    }

    @Test
    void shouldReturnEmptyListForCategoryWithNoProviders() throws Exception {
        mockMvc.perform(get("/api/services?category=Painters")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data", hasSize(0)));
    }

    @Test
    void shouldFilterByLocalityAndKeyword() throws Exception {
        mockMvc.perform(get("/api/services?city=Indiranagar&query=Ramesh")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data", hasSize(1)))
                .andExpect(jsonPath("$.data[0].locality").value("Indiranagar"));
    }

    @Test
    void shouldReturnCategoriesWithAccurateCounts() throws Exception {
        mockMvc.perform(get("/api/services/categories")
                        .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data", hasSize(greaterThanOrEqualTo(8))))
                .andExpect(jsonPath("$.data[?(@.code == 'electrician')].serviceCount", hasItem(1)))
                .andExpect(jsonPath("$.data[?(@.code == 'painter')].serviceCount", hasItem(0)))
                .andExpect(jsonPath("$.data[?(@.code == 'appliance')].serviceCount", hasItem(0)))
                .andExpect(jsonPath("$.data[?(@.code == 'electrician')].count", hasItem("1 Available")))
                .andExpect(jsonPath("$.data[?(@.code == 'painter')].count", hasItem("0 Available")));
    }
}
