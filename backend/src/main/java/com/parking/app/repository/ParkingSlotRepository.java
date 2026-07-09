package com.parking.app.repository;

import com.parking.app.model.ParkingSlot;
import com.parking.app.model.SlotStatus;
import com.parking.app.model.VehicleType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ParkingSlotRepository extends JpaRepository<ParkingSlot, Long> {

    List<ParkingSlot> findByFloorId(Long floorId);

    List<ParkingSlot> findByVehicleType(VehicleType vehicleType);

    List<ParkingSlot> findByFloorIdAndVehicleType(Long floorId, VehicleType vehicleType);

    long countByStatus(SlotStatus status);
}
