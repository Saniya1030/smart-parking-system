package com.parking.app.controller;

import com.parking.app.dto.FloorRequest;
import com.parking.app.model.ParkingFloor;
import com.parking.app.service.FloorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/floors")
@RequiredArgsConstructor
public class FloorController {

    private final FloorService floorService;

    // Viewable by any logged-in user (needed for the filter dropdown)
    @GetMapping
    public ResponseEntity<List<ParkingFloor>> getAllFloors() {
        return ResponseEntity.ok(floorService.getAllFloors());
    }

}
