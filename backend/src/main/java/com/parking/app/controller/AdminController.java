package com.parking.app.controller;

import com.parking.app.dto.DashboardStats;
import com.parking.app.dto.FloorRequest;
import com.parking.app.dto.SlotRequest;
import com.parking.app.model.Booking;
import com.parking.app.model.ParkingFloor;
import com.parking.app.model.ParkingSlot;
import com.parking.app.model.SlotStatus;
import com.parking.app.model.User;
import com.parking.app.service.BookingService;
import com.parking.app.service.DashboardService;
import com.parking.app.service.FloorService;
import com.parking.app.service.SlotService;
import com.parking.app.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * All admin-only endpoints live under /api/admin/**.
 * SecurityConfig already locks this whole path down to ROLE_ADMIN.
 */
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final SlotService slotService;
    private final FloorService floorService;
    private final BookingService bookingService;
    private final UserService userService;
    private final DashboardService dashboardService;

    // ---- Parking Floors CRUD ----
    @PostMapping("/floors")
    public ResponseEntity<ParkingFloor> createFloor(@Valid @RequestBody FloorRequest request) {
        return ResponseEntity.ok(floorService.createFloor(request));
    }

    @PutMapping("/floors/{id}")
    public ResponseEntity<ParkingFloor> updateFloor(@PathVariable Long id, @Valid @RequestBody FloorRequest request) {
        return ResponseEntity.ok(floorService.updateFloor(id, request));
    }

    @DeleteMapping("/floors/{id}")
    public ResponseEntity<Void> deleteFloor(@PathVariable Long id) {
        floorService.deleteFloor(id);
        return ResponseEntity.noContent().build();
    }

    // ---- Parking Slots CRUD ----
    @GetMapping("/slots")
    public ResponseEntity<List<ParkingSlot>> getAllSlots() {
        return ResponseEntity.ok(slotService.getAllSlots());
    }

    @PostMapping("/slots")
    public ResponseEntity<ParkingSlot> createSlot(@Valid @RequestBody SlotRequest request) {
        return ResponseEntity.ok(slotService.createSlot(request));
    }

    @PutMapping("/slots/{id}")
    public ResponseEntity<ParkingSlot> updateSlot(@PathVariable Long id, @Valid @RequestBody SlotRequest request) {
        return ResponseEntity.ok(slotService.updateSlot(id, request));
    }

    // Quick endpoint just for flipping status: available / occupied / maintenance
    @PatchMapping("/slots/{id}/status")
    public ResponseEntity<ParkingSlot> updateStatus(@PathVariable Long id, @RequestParam SlotStatus status) {
        return ResponseEntity.ok(slotService.updateStatus(id, status));
    }

    @DeleteMapping("/slots/{id}")
    public ResponseEntity<Void> deleteSlot(@PathVariable Long id) {
        slotService.deleteSlot(id);
        return ResponseEntity.noContent().build();
    }

    // ---- Bookings (read-only for admin) ----
    @GetMapping("/bookings")
    public ResponseEntity<List<Booking>> getAllBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    // ---- Users (read-only for admin) ----
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    // ---- Dashboard stats ----
    @GetMapping("/dashboard")
    public ResponseEntity<DashboardStats> getDashboardStats() {
        return ResponseEntity.ok(dashboardService.getStats());
    }
}
