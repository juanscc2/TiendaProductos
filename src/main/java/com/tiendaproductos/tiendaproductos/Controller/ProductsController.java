package com.tiendaproductos.tiendaproductos.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.HttpStatus;
import com.tiendaproductos.tiendaproductos.Model.Dtos.ProductoDtoResponse;
import com.tiendaproductos.tiendaproductos.Service.ProductoServiceImpl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;


@RestController
@RequestMapping("/productos")
public class ProductsController {

    @Autowired
    ProductoServiceImpl productoServiceImpl;

    @GetMapping("/list")
    public ResponseEntity<List<ProductoDtoResponse>> findAllProducts() {
        
        return new ResponseEntity<>(productoServiceImpl.findAllProducts(),HttpStatus.OK);
    }
    @GetMapping("/{id}")
    public ResponseEntity<ProductoDtoResponse> findById(@PathVariable Integer id){
        return new ResponseEntity<>(productoServiceImpl.getbyId(id),HttpStatus.OK);
    }
    
 
    
}
