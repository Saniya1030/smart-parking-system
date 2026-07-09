package com.parking.app.service;

import com.parking.app.dto.FloorRequest;
import com.parking.app.model.ParkingFloor;
import com.parking.app.repository.ParkingFloorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FloorService {

    private final ParkingFloorRepository floorRepository;

    public List<ParkingFloor> getAllFloors() {
        return floorRepository.findAll();
    }

    public ParkingFloor createFloor(FloorRequest request) {
        ParkingFloor floor = ParkingFloor.builder()
                .name(request.getName())
                .floorNumber(request.getFloorNumber())
                .build();
        return floorRepository.save(floor);
    }

    public ParkingFloor updateFloor(Long id, FloorRequest request) {
        ParkingFloor floor = floorRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Floor not found"));
        floor.setName(request.getName());
        floor.setFloorNumber(request.getFloorNumber());
        return floorRepository.save(floor);
    }

    public void deleteFloor(Long id) {
        floorRepository.deleteById(id);
    }
}
