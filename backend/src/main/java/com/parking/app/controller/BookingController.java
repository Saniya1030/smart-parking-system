package com.parking.app.controller;

import com.parking.app.model.Booking;
import com.parking.app.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @PostMapping("/{slotId}")
    public ResponseEntity<Booking> bookSlot(Authentication authentication, @PathVariable Long slotId) {
        return ResponseEntity.ok(bookingService.bookSlot(authentication.getName(), slotId));
    }

    @PutMapping("/{bookingId}/cancel")
    public ResponseEntity<Booking> cancelBooking(Authentication authentication, @PathVariable Long bookingId) {
        return ResponseEntity.ok(bookingService.cancelBooking(authentication.getName(), bookingId));
    }

    @GetMapping("/my")
    public ResponseEntity<List<Booking>> getMyBookings(Authentication authentication) {
        return ResponseEntity.ok(bookingService.getUserBookings(authentication.getName()));
    }
}
