package com.tiendaproductos.tiendaproductos.Controller;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.DisplayName;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import com.tiendaproductos.tiendaproductos.Model.Dtos.ProductoDtoResponse;
import com.tiendaproductos.tiendaproductos.Service.ProductoServiceImpl;

@DisplayName("Pruebas unitarias para ProductsController")
class ProductsControllerTest {

    @Mock
    private ProductoServiceImpl productoServiceImpl;

    @InjectMocks
    private ProductsController productsController;

    private ProductoDtoResponse producto1;
    private ProductoDtoResponse producto2;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        producto1 = new ProductoDtoResponse("Laptop", 5);
        producto2 = new ProductoDtoResponse("Mouse", 20);
    }

    @Test
    @DisplayName("Debe retornar lista de todos los productos con HTTP 200")
    void testFindAllProducts() {
        // Arrange
        List<ProductoDtoResponse> productos = List.of(producto1, producto2);
        when(productoServiceImpl.findAllProducts()).thenReturn(productos);

        // Act
        ResponseEntity<List<ProductoDtoResponse>> resultado = productsController.findAllProducts();

        // Assert
        assertNotNull(resultado);
        assertEquals(HttpStatus.OK, resultado.getStatusCode());
        assertEquals(2, resultado.getBody().size());
        assertEquals("Laptop", resultado.getBody().get(0).getNombre());
        assertEquals(5, resultado.getBody().get(0).getStock());
        verify(productoServiceImpl, times(1)).findAllProducts();
    }

    @Test
    @DisplayName("Debe retornar lista vacía cuando no hay productos")
    void testFindAllProductsEmpty() {
        // Arrange
        when(productoServiceImpl.findAllProducts()).thenReturn(List.of());

        // Act
        ResponseEntity<List<ProductoDtoResponse>> resultado = productsController.findAllProducts();

        // Assert
        assertNotNull(resultado);
        assertEquals(HttpStatus.OK, resultado.getStatusCode());
        assertTrue(resultado.getBody().isEmpty());
        assertEquals(0, resultado.getBody().size());
        verify(productoServiceImpl, times(1)).findAllProducts();
    }

    @Test
    @DisplayName("Debe retornar un producto por ID con HTTP 200")
    void testFindById() {
        // Arrange
        Integer productId = 1;
        when(productoServiceImpl.getbyId(productId)).thenReturn(producto1);

        // Act
        ResponseEntity<ProductoDtoResponse> resultado = productsController.findById(productId);

        // Assert
        assertNotNull(resultado);
        assertEquals(HttpStatus.OK, resultado.getStatusCode());
        assertEquals("Laptop", resultado.getBody().getNombre());
        assertEquals(5, resultado.getBody().getStock());
        verify(productoServiceImpl, times(1)).getbyId(productId);
    }

    @Test
    @DisplayName("Debe retornar excepción cuando producto no existe")
    void testFindByIdNotFound() {
        // Arrange
        Integer productId = 999;
        when(productoServiceImpl.getbyId(productId))
                .thenThrow(new RuntimeException("Producto no encontrado"));

        // Act & Assert
        assertThrows(RuntimeException.class, () -> {
            productsController.findById(productId);
        });
        verify(productoServiceImpl, times(1)).getbyId(productId);
    }

    @Test
    @DisplayName("Debe retornar producto con stock cero")
    void testFindByIdWithZeroStock() {
        // Arrange
        Integer productId = 3;
        ProductoDtoResponse productoSinStock = new ProductoDtoResponse("Tablet", 0);
        when(productoServiceImpl.getbyId(productId)).thenReturn(productoSinStock);

        // Act
        ResponseEntity<ProductoDtoResponse> resultado = productsController.findById(productId);

        // Assert
        assertNotNull(resultado);
        assertEquals(HttpStatus.OK, resultado.getStatusCode());
        assertEquals("Tablet", resultado.getBody().getNombre());
        assertEquals(0, resultado.getBody().getStock());
        verify(productoServiceImpl, times(1)).getbyId(productId);
    }

    @Test
    @DisplayName("Debe retornar varios productos con valores diferentes")
    void testFindAllProductsMultiple() {
        // Arrange
        ProductoDtoResponse producto3 = new ProductoDtoResponse("Teclado", 15);
        List<ProductoDtoResponse> productos = List.of(producto1, producto2, producto3);
        when(productoServiceImpl.findAllProducts()).thenReturn(productos);

        // Act
        ResponseEntity<List<ProductoDtoResponse>> resultado = productsController.findAllProducts();

        // Assert
        assertNotNull(resultado);
        assertEquals(3, resultado.getBody().size());
        assertEquals("Teclado", resultado.getBody().get(2).getNombre());
        assertEquals(15, resultado.getBody().get(2).getStock());
        verify(productoServiceImpl, times(1)).findAllProducts();
    }

    @Test
    @DisplayName("Debe retornar producto con ID específico")
    void testFindByIdSecondProduct() {
        // Arrange
        Integer productId = 2;
        when(productoServiceImpl.getbyId(productId)).thenReturn(producto2);

        // Act
        ResponseEntity<ProductoDtoResponse> resultado = productsController.findById(productId);

        // Assert
        assertNotNull(resultado);
        assertEquals(HttpStatus.OK, resultado.getStatusCode());
        assertEquals("Mouse", resultado.getBody().getNombre());
        assertEquals(20, resultado.getBody().getStock());
        verify(productoServiceImpl, times(1)).getbyId(productId);
    }
}
