package com.localmarket.config;

import com.localmarket.service.ServiceCategory;
import com.localmarket.service.ServiceCategoryRepository;
import com.localmarket.service.ServiceListing;
import com.localmarket.service.ServiceRepository;
import com.localmarket.user.Role;
import com.localmarket.user.User;
import com.localmarket.user.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ServiceCategoryRepository categoryRepository;
    private final ServiceRepository serviceRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository,
                           ServiceCategoryRepository categoryRepository,
                           ServiceRepository serviceRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.categoryRepository = categoryRepository;
        this.serviceRepository = serviceRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedUsers();
        seedCategories();
        seedServices();
    }

    private void seedUsers() {
        List<User> demoUsers = Arrays.asList(
                new User("Rahul Verma", "customer@localmarket.com",
                        passwordEncoder.encode("Customer@123"), "+91 98765 00001",
                        Role.CUSTOMER, "Koramangala", "Bengaluru"),

                new User("Ramesh Sharma", "provider@localmarket.com",
                        passwordEncoder.encode("Provider@123"), "+91 98765 43210",
                        Role.SERVICE_PROVIDER, "Indiranagar", "Bengaluru"),

                new User("Ajay Hardware Store", "seller@localmarket.com",
                        passwordEncoder.encode("Seller@123"), "+91 98765 00003",
                        Role.SELLER, "HSR Layout", "Bengaluru"),

                new User("Rajesh Kumar (PG Owner)", "owner@localmarket.com",
                        passwordEncoder.encode("Owner@123"), "+91 98440 33221",
                        Role.PROPERTY_OWNER, "Koramangala 4th Block", "Bengaluru"),

                new User("Platform Administrator", "admin@localmarket.com",
                        passwordEncoder.encode("Admin@123"), "+91 98765 99999",
                        Role.ADMIN, "Central Admin Office", "Bengaluru")
        );

        for (User user : demoUsers) {
            if (!userRepository.existsByEmail(user.getEmail())) {
                userRepository.save(user);
            }
        }
    }

    private void seedCategories() {
        List<ServiceCategory> categories = Arrays.asList(
                new ServiceCategory("electrician", "Electricians", "Zap", "Wiring, repairs, appliance installations & emergencies"),
                new ServiceCategory("plumber", "Plumbers", "Wrench", "Leak repairs, pipe installations, drainage & taps"),
                new ServiceCategory("mechanic", "Mechanics", "Car", "Bike/car servicing, breakdown help & maintenance"),
                new ServiceCategory("tutor", "Tutors", "GraduationCap", "School, college, coding, math & language coaching"),
                new ServiceCategory("cleaning", "Home Cleaning", "Sparkles", "Deep home cleaning, sofa & kitchen sanitization"),
                new ServiceCategory("carpenter", "Carpentry", "Hammer", "Furniture making, repair, hinges & wood polishing"),
                new ServiceCategory("appliance", "Appliance Repair", "Tv", "AC, refrigerator, washing machine & microwave care"),
                new ServiceCategory("painter", "Painters", "Paintbrush", "Interior/exterior painting & waterproof treatment")
        );

        for (ServiceCategory category : categories) {
            if (!categoryRepository.existsByCode(category.getCode())) {
                categoryRepository.save(category);
            }
        }
    }

    private void seedServices() {
        List<ServiceListing> sampleListings = Arrays.asList(
                new ServiceListing(
                        "Ramesh Sharma", "electrician", "Electricians",
                        "Certified Master Electrician & Wiring Expert",
                        "Indiranagar", "Bengaluru", 299.0, "per hour",
                        4.9, 128, "8+ years", "+91 98765 43210",
                        "Specializes in residential electrical troubleshooting, short circuits, switchboard replacements, ceiling fan installations, and inverter setups.",
                        true
                ),
                new ServiceListing(
                        "Priya Nair", "tutor", "Tutors",
                        "Mathematics, Physics & Python Tutor",
                        "Koramangala", "Bengaluru", 500.0, "per hour",
                        5.0, 94, "5+ years", "+91 98450 12345",
                        "M.Sc. graduate offering personalized 1-on-1 coaching for 10th-12th standard CBSE/ICSE boards, plus introductory programming for college students.",
                        true
                ),
                new ServiceListing(
                        "Suresh Patil", "mechanic", "Mechanics",
                        "Two-Wheeler & Multi-Brand Car Mechanic",
                        "HSR Layout", "Bengaluru", 350.0, "base visit",
                        4.8, 112, "10+ years", "+91 97312 88990",
                        "Doorstep bike oil change, brake adjustments, puncture fixing, battery replacement, and car breakdown diagnosis across HSR and nearby sectors.",
                        true
                ),
                new ServiceListing(
                        "Amit Verma", "plumber", "Plumbers",
                        "Sanitary & Plumbing Specialist",
                        "Whitefield", "Bengaluru", 249.0, "per hour",
                        4.7, 85, "6+ years", "+91 96112 34567",
                        "Expertise in resolving high-pressure leakages, blocked pipelines, bathroom fittings, flush tank overhauls, and RO water filter connections.",
                        true
                ),
                new ServiceListing(
                        "Sneha Mukherjee", "cleaning", "Home Cleaning",
                        "Eco-Friendly Deep Home & Kitchen Cleaning",
                        "BTM Layout", "Bengaluru", 799.0, "per visit",
                        4.9, 150, "4+ years", "+91 99001 22334",
                        "Complete home sanitization using pet-safe, non-toxic products. Includes deep scrub of kitchen counters, chimney degreasing, and bathroom descaling.",
                        true
                ),
                new ServiceListing(
                        "David Joseph", "carpenter", "Carpentry",
                        "Custom Furniture Making & Wood Restoration",
                        "Marathahalli", "Bengaluru", 400.0, "per hour",
                        4.8, 73, "12+ years", "+91 94480 66778",
                        "Modular kitchen adjustments, wardrobe latch fixes, bespoke study tables, lock installations, and timber polish with precision finishing.",
                        true
                )
        );

        for (ServiceListing listing : sampleListings) {
            if (!serviceRepository.existsByTitle(listing.getTitle())) {
                serviceRepository.save(listing);
            }
        }
    }
}
