package com.parking.app.service;

import com.parking.app.dto.SlotRequest;
import com.parking.app.model.ParkingFloor;
import com.parking.app.model.ParkingSlot;
import com.parking.app.model.SlotStatus;
import com.parking.app.model.VehicleType;
import com.parking.app.repository.ParkingFloorRepository;
import com.parking.app.repository.ParkingSlotRepository;
import com.parking.app.websocket.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SlotService {

    private final ParkingSlotRepository slotRepository;
    private final ParkingFloorRepository floorRepository;
    private final NotificationService notificationService;

    public List<ParkingSlot> getAllSlots() {
        return slotRepository.findAll();
    }

    // Filter slots by floor and/or vehicle type - just plain JPA queries
    public List<ParkingSlot> filterSlots(Long floorId, VehicleType vehicleType) {
        if (floorId != null && vehicleType != null) {
            return slotRepository.findByFloorIdAndVehicleType(floorId, vehicleType);
        } else if (floorId != null) {
            return slotRepository.findByFloorId(floorId);
        } else if (vehicleType != null) {
            return slotRepository.findByVehicleType(vehicleType);
        }
        return slotRepository.findAll();
    }

    public ParkingSlot createSlot(SlotRequest request) {
        ParkingFloor floor = floorRepository.findById(request.getFloorId())
                .orElseThrow(() -> new IllegalArgumentException("Floor not found"));

        ParkingSlot slot = ParkingSlot.builder()
                .slotNumber(request.getSlotNumber())
                .vehicleType(request.getVehicleType())
                .status(request.getStatus() != null ? request.getStatus() : SlotStatus.AVAILABLE)
                .floor(floor)
                .build();

        ParkingSlot saved = slotRepository.save(slot);
        notificationService.broadcastSlotUpdate(saved);
        return saved;
    }

    public ParkingSlot updateSlot(Long id, SlotRequest request) {
        ParkingSlot slot = slotRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Slot not found"));

        if (request.getSlotNumber() != null) slot.setSlotNumber(request.getSlotNumber());
        if (request.getVehicleType() != null) slot.setVehicleType(request.getVehicleType());
        if (request.getStatus() != null) slot.setStatus(request.getStatus());

        if (request.getFloorId() != null) {
            ParkingFloor floor = floorRepository.findById(request.getFloorId())
                    .orElseThrow(() -> new IllegalArgumentException("Floor not found"));
            slot.setFloor(floor);
        }

        ParkingSlot saved = slotRepository.save(slot);
        notificationService.broadcastSlotUpdate(saved);
        return saved;
    }

    // Just updating an enum field, as planned
    public ParkingSlot updateStatus(Long id, SlotStatus status) {
        ParkingSlot slot = slotRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Slot not found"));
        slot.setStatus(status);
        ParkingSlot saved = slotRepository.save(slot);
        notificationService.broadcastSlotUpdate(saved);
        return saved;
    }

    public void deleteSlot(Long id) {
        slotRepository.deleteById(id);
        notificationService.broadcastNotification("SLOT_DELETED", "Slot " + id + " was removed");
    }

    public long countByStatus(SlotStatus status) {
        return slotRepository.countByStatus(status);
    }
}
