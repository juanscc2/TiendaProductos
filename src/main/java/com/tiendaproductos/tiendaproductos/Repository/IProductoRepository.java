package com.tiendaproductos.tiendaproductos.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.tiendaproductos.tiendaproductos.Model.Producto;
@Repository
public interface  IProductoRepository extends JpaRepository<Producto, Integer> {    
}