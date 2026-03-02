-- Insert Usuarios (Password: admin123 for admin, user123 for user)
INSERT INTO usuarios (email, password, nombre, rol, activo) VALUES 
('admin@tienda.com', '$2a$10$dXJ3SW6G7P50eexknqnlAOxvlGeAvqPzMQCWyUgplUKJqnllFa.Oi', 'Admin', 'ADMIN', true);
INSERT INTO usuarios (email, password, nombre, rol, activo) VALUES 
('user@tienda.com', '$2a$10$FrLdL9n/K7FQrh9sS/tX4.uSIq8v7FQrK7uL2Qz8K6sL8vL.M9aO2', 'Usuario Test', 'USER', true);

-- Insert Productos
INSERT INTO productos (nombre, stock) VALUES ('Laptop Dell', 15);
INSERT INTO productos (nombre, stock) VALUES ('Mouse Logitech', 50);
INSERT INTO productos (nombre, stock) VALUES ('Teclado Mecánico', 30);
INSERT INTO productos (nombre, stock) VALUES ('Monitor Samsung 24"', 20);
INSERT INTO productos (nombre, stock) VALUES ('Audífonos Sony', 25);