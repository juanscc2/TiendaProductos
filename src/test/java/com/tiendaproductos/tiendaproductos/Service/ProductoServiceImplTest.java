package com.tiendaproductos.tiendaproductos.Service;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.MockitoAnnotations;

import com.tiendaproductos.tiendaproductos.Model.Dtos.ProductoDtoResponse;
import com.tiendaproductos.tiendaproductos.Model.Producto;
import com.tiendaproductos.tiendaproductos.Repository.IProductoRepository;

@DisplayName("Pruebas unitarias para ProductoServiceImpl")
class ProductoServiceImplTest {

    @Mock
    private IProductoRepository iProductoRepository;

    @InjectMocks
    private ProductoServiceImpl productoServiceImpl;

    private Producto producto1;
    private Producto producto2;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);

        producto1 = new Producto(1, "Laptop", 5);
        producto2 = new Producto(2, "Mouse", 20);
    }

    @Test
    @DisplayName("Debe retornar lista de todos los productos")
    void testFindAllProducts() {
        // Arrange
        List<Producto> productos = List.of(producto1, producto2);
        when(iProductoRepository.findAll()).thenReturn(productos);

        // Act
        List<ProductoDtoResponse> resultado = productoServiceImpl.findAllProducts();

        // Assert
        assertNotNull(resultado);
        assertEquals(2, resultado.size());
        assertEquals("Laptop", resultado.get(0).getNombre());
        assertEquals(5, resultado.get(0).getStock());
        assertEquals("Mouse", resultado.get(1).getNombre());
        assertEquals(20, resultado.get(1).getStock());
        verify(iProductoRepository, times(1)).findAll();
    }

    @Test
    @DisplayName("Debe retornar lista vacía cuando no hay productos")
    void testFindAllProductsEmpty() {
        // Arrange
        when(iProductoRepository.findAll()).thenReturn(List.of());

        // Act
        List<ProductoDtoResponse> resultado = productoServiceImpl.findAllProducts();

        // Assert
        assertNotNull(resultado);
        assertTrue(resultado.isEmpty());
        assertEquals(0, resultado.size());
        verify(iProductoRepository, times(1)).findAll();
    }

    @Test
    @DisplayName("Debe retornar un producto por ID válido")
    void testGetByIdSuccess() {
        // Arrange
        Integer productId = 1;
        when(iProductoRepository.findById(productId)).thenReturn(Optional.of(producto1));

        // Act
        ProductoDtoResponse resultado = productoServiceImpl.getbyId(productId);

        // Assert
        assertNotNull(resultado);
        assertEquals("Laptop", resultado.getNombre());
        assertEquals(5, resultado.getStock());
        verify(iProductoRepository, times(1)).findById(productId);
    }

    @Test
    @DisplayName("Debe lanzar excepción cuando el producto no existe")
    void testGetByIdNotFound() {
        // Arrange
        Integer productId = 999;
        when(iProductoRepository.findById(productId)).thenReturn(Optional.empty());

        // Act & Assert
        assertThrows(RuntimeException.class, () -> {
            productoServiceImpl.getbyId(productId);
        });
        verify(iProductoRepository, times(1)).findById(productId);
    }

    @Test
    @DisplayName("Debe lanzar excepción con mensaje correcto cuando producto no encontrado")
    void testGetByIdNotFoundMessage() {
        // Arrange
        Integer productId = 999;
        when(iProductoRepository.findById(productId)).thenReturn(Optional.empty());

        // Act & Assert
        RuntimeException exception = assertThrows(RuntimeException.class, () -> {
            productoServiceImpl.getbyId(productId);
        });
        assertEquals("Producto no encontrado", exception.getMessage());
    }

    @Test
    @DisplayName("Debe retornar producto con stock cero")
    void testGetByIdWithZeroStock() {
        // Arrange
        Producto productoSinStock = new Producto(3, "Tablet", 0);
        Integer productId = 3;
        when(iProductoRepository.findById(productId)).thenReturn(Optional.of(productoSinStock));

        // Act
        ProductoDtoResponse resultado = productoServiceImpl.getbyId(productId);

        // Assert
        assertNotNull(resultado);
        assertEquals("Tablet", resultado.getNombre());
        assertEquals(0, resultado.getStock());
    }
}
