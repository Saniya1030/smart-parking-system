package com.parking.app.controller;

import com.parking.app.model.ParkingSlot;
import com.parking.app.model.VehicleType;
import com.parking.app.service.SlotService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/slots")
@RequiredArgsConstructor
public class SlotController {

    private final SlotService slotService;

    // GET /api/slots?floorId=1&vehicleType=CAR  (both optional)
    @GetMapping
    public ResponseEntity<List<ParkingSlot>> getSlots(
            @RequestParam(required = false) Long floorId,
            @RequestParam(required = false) VehicleType vehicleType) {
        return ResponseEntity.ok(slotService.filterSlots(floorId, vehicleType));
    }
}
