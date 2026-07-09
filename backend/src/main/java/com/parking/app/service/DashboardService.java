package com.parking.app.service;

import com.parking.app.dto.DashboardStats;
import com.parking.app.model.SlotStatus;
import com.parking.app.repository.BookingRepository;
import com.parking.app.repository.ParkingSlotRepository;
import com.parking.app.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final ParkingSlotRepository slotRepository;
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;

    // Just JPA COUNT queries, no analytics library needed
    public DashboardStats getStats() {
        long total = slotRepository.count();
        long available = slotRepository.countByStatus(SlotStatus.AVAILABLE);
        long occupied = slotRepository.countByStatus(SlotStatus.OCCUPIED);
        long maintenance = slotRepository.countByStatus(SlotStatus.MAINTENANCE);

        LocalDateTime startOfDay = LocalDate.now().atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1);
        long todaysBookings = bookingRepository.countTodayBookings(startOfDay, endOfDay);

        long totalUsers = userRepository.count();

        return new DashboardStats(total, available, occupied, maintenance, todaysBookings, totalUsers);
    }
}
