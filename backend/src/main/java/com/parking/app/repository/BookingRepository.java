package com.parking.app.repository;

import com.parking.app.model.Booking;
import com.parking.app.model.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserIdOrderByBookedAtDesc(Long userId);

    List<Booking> findAllByOrderByBookedAtDesc();

    long countByStatusAndBookedAtBetween(BookingStatus status, LocalDateTime start, LocalDateTime end);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.status = 'ACTIVE' AND b.bookedAt BETWEEN :start AND :end")
    long countTodayBookings(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
}
