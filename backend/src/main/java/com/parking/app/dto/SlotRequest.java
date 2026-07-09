package com.parking.app.dto;

import com.parking.app.model.SlotStatus;
import com.parking.app.model.VehicleType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class SlotRequest {
    @NotBlank
    private String slotNumber;

    @NotNull
    private VehicleType vehicleType;

    private SlotStatus status; // optional, defaults to AVAILABLE

    @NotNull
    private Long floorId;
}
