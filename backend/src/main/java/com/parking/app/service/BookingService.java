package com.parking.app.service;

import com.parking.app.model.*;
import com.parking.app.repository.BookingRepository;
import com.parking.app.repository.ParkingSlotRepository;
import com.parking.app.repository.UserRepository;
import com.parking.app.websocket.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final ParkingSlotRepository slotRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public Booking bookSlot(String userEmail, Long slotId) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        ParkingSlot slot = slotRepository.findById(slotId)
                .orElseThrow(() -> new IllegalArgumentException("Slot not found"));

        if (slot.getStatus() != SlotStatus.AVAILABLE) {
            throw new IllegalStateException("Slot is not available");
        }

        slot.setStatus(SlotStatus.OCCUPIED);
        slotRepository.save(slot);

        Booking booking = Booking.builder()
                .user(user)
                .slot(slot)
                .status(BookingStatus.ACTIVE)
                .bookedAt(LocalDateTime.now())
                .build();

        Booking saved = bookingRepository.save(booking);

        // Real-time updates: slot status change + toast notification
        notificationService.broadcastSlotUpdate(slot);
        notificationService.broadcastNotification(
                "BOOKING_CONFIRMED",
                "Slot " + slot.getSlotNumber() + " booked by " + user.getFullName()
        );

        return saved;
    }

    public Booking cancelBooking(String userEmail, Long bookingId) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found"));

        if (!booking.getUser().getEmail().equals(userEmail)) {
            throw new SecurityException("You can only cancel your own bookings");
        }

        if (booking.getStatus() != BookingStatus.ACTIVE) {
            throw new IllegalStateException("Booking is not active");
        }

        booking.setStatus(BookingStatus.CANCELLED);
        booking.setCancelledAt(LocalDateTime.now());
        bookingRepository.save(booking);

        ParkingSlot slot = booking.getSlot();
        slot.setStatus(SlotStatus.AVAILABLE);
        slotRepository.save(slot);

        notificationService.broadcastSlotUpdate(slot);
        notificationService.broadcastNotification(
                "BOOKING_CANCELLED",
                "Slot " + slot.getSlotNumber() + " is now available"
        );

        return booking;
    }

    public List<Booking> getUserBookings(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
        return bookingRepository.findByUserIdOrderByBookedAtDesc(user.getId());
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAllByOrderByBookedAtDesc();
    }
}
