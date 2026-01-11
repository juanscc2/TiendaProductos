package com.tiendaproductos.tiendaproductos.Model.Dtos;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ProductoDtoResponse {
    
    public String nombre;

    public int stock;
}

