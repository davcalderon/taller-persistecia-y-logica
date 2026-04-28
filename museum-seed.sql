CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

INSERT INTO museum (id, name, description, address, city, image, "foundedYear") VALUES
(gen_random_uuid(), 'Museo Nacional de Colombia', 'El museo más antiguo del país', 'Cra. 7 #28-66', 'Bogotá', 'https://example.com/img1.jpg', 1823),
(gen_random_uuid(), 'Museo del Oro', 'Colección de orfebrería precolombina', 'Cra. 6 #15-88', 'Bogotá', 'https://example.com/img2.jpg', 1939),
(gen_random_uuid(), 'Museo de Arte Moderno de Bogotá', 'Arte contemporáneo colombiano', 'Cra. 24 #6-00', 'Bogotá', 'https://example.com/img3.jpg', 1962),
(gen_random_uuid(), 'Museo de Antioquia', 'Arte e historia de Antioquia', 'Cra. 52a #52-43', 'Medellín', 'https://example.com/img4.jpg', 1888),
(gen_random_uuid(), 'Museo de Arte Moderno de Medellín', 'Arte moderno y contemporáneo', 'Cra. 44 #19a-100', 'Medellín', 'https://example.com/img5.jpg', 1978),
(gen_random_uuid(), 'Museo del Oro Zenú', 'Orfebrería de la cultura Zenú', 'Cra. 5 #34-49', 'Cartagena', 'https://example.com/img6.jpg', 1942),
(gen_random_uuid(), 'Museo Histórico de Cartagena', 'Historia colonial de Cartagena', 'Plaza de Bolívar', 'Cartagena', 'https://example.com/img7.jpg', 1924),
(gen_random_uuid(), 'Museo La Merced', 'Arte colonial y republicano', 'Cra. 4 #6-59', 'Cali', 'https://example.com/img8.jpg', 1956),
(gen_random_uuid(), 'Museo del Oro Calima', 'Piezas de la cultura Calima', 'Cra. 4 #7-18', 'Cali', 'https://example.com/img9.jpg', 1971),
(gen_random_uuid(), 'Museo Arqueológico de Sogamoso', 'Cultura Muisca del altiplano', 'Cra. 11 #6-45', 'Sogamoso', 'https://example.com/img10.jpg', 1943),
(gen_random_uuid(), 'Museo del Oro Nariño', 'Orfebrería prehispánica de Nariño', 'Cra. 21 #18-23', 'Pasto', 'https://example.com/img11.jpg', 1954),
(gen_random_uuid(), 'Casa Museo Antonio Nariño', 'Vida del prócer de la independencia', 'Cra. 8 #65-30', 'Bogotá', 'https://example.com/img12.jpg', 1880),
(gen_random_uuid(), 'Museo de Arte Colonial', 'Arte colonial neogranadino', 'Cra. 6 #9-77', 'Bogotá', 'https://example.com/img13.jpg', 1942),
(gen_random_uuid(), 'Museo Etnográfico Miguel Ángel Builes', 'Etnografía del Chocó', 'Cra. 45 #52-75', 'Medellín', 'https://example.com/img14.jpg', 1960),
(gen_random_uuid(), 'Museo de Ciencias Naturales', 'Flora y fauna colombiana', 'Av. El Dorado', 'Bogotá', 'https://example.com/img15.jpg', 1936),
(gen_random_uuid(), 'Museo Militar de Colombia', 'Historia militar del país', 'Cra. 7 #27-45', 'Bogotá', 'https://example.com/img16.jpg', 1968),
(gen_random_uuid(), 'Museo de la Independencia', 'Casa del Florero - 1810', 'Cra. 7 #11-28', 'Bogotá', 'https://example.com/img17.jpg', 1960),
(gen_random_uuid(), 'Museo Cementerio San Pedro', 'Patrimonio arquitectónico funerario', 'Cra. 51 #68-68', 'Medellín', 'https://example.com/img18.jpg', 1842),
(gen_random_uuid(), 'Museo Bolivariano de Arte Contemporáneo', 'Arte contemporáneo del Caribe', 'Cra. 1C #22-47', 'Santa Marta', 'https://example.com/img19.jpg', 1988),
(gen_random_uuid(), 'Museo del Caribe', 'Historia y cultura del Caribe colombiano', 'Cra. 36 #40-07', 'Barranquilla', 'https://example.com/img20.jpg', 2009);