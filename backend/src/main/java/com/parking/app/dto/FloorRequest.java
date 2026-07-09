package com.parking.app.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class FloorRequest {
    @NotBlank
    private String name;

    private Integer floorNumber;
}
