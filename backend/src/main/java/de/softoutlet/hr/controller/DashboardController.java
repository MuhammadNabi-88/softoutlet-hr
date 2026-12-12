package de.softoutlet.hr.controller;

import de.softoutlet.hr.repository.EmployeeRepository;
import de.softoutlet.hr.model.EmployeeStatus;
import org.springframework.web.bind.annotation.*;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = { "http://localhost:4200", "http://127.0.0.1:4200" })
public class DashboardController {
    private final EmployeeRepository repo;

    public DashboardController(EmployeeRepository repo) {
        this.repo = repo;
    }

    @GetMapping("/summary")
    public Map<String, Object> summary() {
        var all = repo.findAll();
        Map<String, Long> byStatus = Arrays.stream(EmployeeStatus.values())
                .collect(Collectors.toMap(Enum::name, s -> all.stream().filter(e -> e.getStatus() == s).count()));
        Map<String, Long> byDepartment = all.stream()
                .collect(Collectors.groupingBy(e -> e.getDepartment(), TreeMap::new, Collectors.counting()));
        Map<String, Long> byLocation = all.stream()
                .collect(Collectors.groupingBy(e -> e.getLocation(), TreeMap::new, Collectors.counting()));
        return Map.of("total", all.size(), "byStatus", byStatus, "byDepartment", byDepartment, "byLocation",
                byLocation);
    }
}
