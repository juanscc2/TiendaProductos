package com.tiendaproductos.tiendaproductos.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tiendaproductos.tiendaproductos.Model.Dtos.ProductoDtoResponse;
import com.tiendaproductos.tiendaproductos.Repository.IProductoRepository;
import java.util.Optional;

import javax.management.RuntimeErrorException;

import com.tiendaproductos.tiendaproductos.Model.Producto;


@Service
public class ProductoServiceImpl implements IProductoService{

    @Autowired
    private IProductoRepository iProductoRepository;

    @Override
    public List<ProductoDtoResponse> findAllProducts() {
        return iProductoRepository.findAll()
        .stream()
        .map(producto->new ProductoDtoResponse(
            producto.name,
            producto.stock
        )).toList();
    }
    @Override
    public ProductoDtoResponse getbyId(Integer Id){
        Optional<Producto> producto=iProductoRepository.findById(Id);
        return producto.map(p->
            new ProductoDtoResponse(
                p.name,
                p.stock))
            .orElseThrow(()->new RuntimeException("Producto no encontrado"));
        
    }

}
