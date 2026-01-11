package com.tiendaproductos.tiendaproductos.Service;

import java.util.List;

import com.tiendaproductos.tiendaproductos.Model.Dtos.ProductoDtoResponse;

public interface IProductoService {
    List<ProductoDtoResponse> findAllProducts();
    ProductoDtoResponse getbyId(Integer Id);
}
