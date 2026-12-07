-- FINCA
INSERT INTO fincas (nombre, ubicacion) VALUES ('La Esperanza', 'Antioquia, Colombia');

-- USUARIOS (1 por rol)
INSERT INTO usuarios (nombre, email, password_hash, rol, finca_id) VALUES
  ('Carlos Admin',    'admin@lecheria.com',       '123456', 'admin',       1),
  ('Juan Vaquero',    'vaquero@lecheria.com',     '123456', 'vaquero',     1),
  ('Dra. María Vet',  'veterinario@lecheria.com', '123456', 'veterinario', 1),
  ('Pedro Mayordomo', 'mayordomo@lecheria.com',   '123456', 'mayordomo',   1);

-- 20 VACAS HOLSTEIN
INSERT INTO animales (arete, nombre, raza, sexo, fecha_nacimiento, peso_actual, estado, finca_id) VALUES
  ('1001', 'Luna',      'Holstein', 'H', '2021-03-10', 540.00, 'activa', 1),
  ('1002', 'Estrella',  'Holstein', 'H', '2020-07-22', 560.00, 'activa', 1),
  ('1003', 'Manchas',   'Holstein', 'H', '2022-01-15', 510.00, 'activa', 1),
  ('1004', 'Canela',    'Holstein', 'H', '2019-11-05', 580.00, 'activa', 1),
  ('1005', 'Nube',      'Holstein', 'H', '2021-09-30', 520.00, 'activa', 1),
  ('1006', 'Pecas',     'Holstein', 'H', '2020-04-18', 550.00, 'activa', 1),
  ('1007', 'Margarita', 'Holstein', 'H', '2022-06-12', 495.00, 'activa', 1),
  ('1008', 'Violeta',   'Holstein', 'H', '2019-02-28', 575.00, 'activa', 1),
  ('1009', 'Blanca',    'Holstein', 'H', '2021-12-01', 530.00, 'activa', 1),
  ('1010', 'Rosa',      'Holstein', 'H', '2020-10-14', 545.00, 'activa', 1),
  ('1011', 'Gitana',    'Holstein', 'H', '2019-08-09', 565.00, 'seca',   1),
  ('1012', 'Perla',     'Holstein', 'H', '2021-04-25', 525.00, 'activa', 1),
  ('1013', 'Dalia',     'Holstein', 'H', '2022-03-08', 500.00, 'activa', 1),
  ('1014', 'Chispa',    'Holstein', 'H', '2020-12-19', 535.00, 'activa', 1),
  ('1015', 'Mariposa',  'Holstein', 'H', '2021-07-07', 515.00, 'activa', 1),
  ('1016', 'Aurora',    'Holstein', 'H', '2019-06-16', 570.00, 'seca',   1),
  ('1017', 'Lluvia',    'Holstein', 'H', '2022-09-03', 480.00, 'activa', 1),
  ('1018', 'Clavel',    'Holstein', 'H', '2020-02-11', 555.00, 'activa', 1),
  ('1019', 'Lucero',    'Holstein', 'H', '2021-05-30', 525.00, 'activa', 1),
  ('1020', 'Pinta',     'Holstein', 'H', '2020-08-25', 550.00, 'activa', 1);

-- 2 VACAS JERSEY
INSERT INTO animales (arete, nombre, raza, sexo, fecha_nacimiento, peso_actual, estado, finca_id) VALUES
  ('1021', 'Mantequilla', 'Jersey', 'H', '2020-05-12', 410.00, 'activa', 1),
  ('1022', 'Caramelo',    'Jersey', 'H', '2021-08-19', 395.00, 'activa', 1);

-- 1 TORO HOLSTEIN
INSERT INTO animales (arete, nombre, raza, sexo, fecha_nacimiento, peso_actual, estado, finca_id) VALUES
  ('2001', 'Trueno', 'Holstein', 'M', '2020-05-20', 750.00, 'activa', 1);

-- 7 NOVILLAS HOLSTEIN
INSERT INTO animales (arete, nombre, raza, sexo, fecha_nacimiento, peso_actual, estado, finca_id) VALUES
  ('3001', 'Nieve',     'Holstein', 'H', CURRENT_DATE - INTERVAL '8 months',  320.00, 'novilla', 1),
  ('3002', 'Azucena',   'Holstein', 'H', CURRENT_DATE - INTERVAL '10 months', 340.00, 'novilla', 1),
  ('3003', 'Brisa',     'Holstein', 'H', CURRENT_DATE - INTERVAL '12 months', 365.00, 'novilla', 1),
  ('3004', 'Camelia',   'Holstein', 'H', CURRENT_DATE - INTERVAL '14 months', 390.00, 'novilla', 1),
  ('3005', 'Dorada',    'Holstein', 'H', CURRENT_DATE - INTERVAL '16 months', 410.00, 'novilla', 1),
  ('3006', 'Esmeralda', 'Holstein', 'H', CURRENT_DATE - INTERVAL '18 months', 430.00, 'novilla', 1),
  ('3007', 'Fresa',     'Holstein', 'H', CURRENT_DATE - INTERVAL '20 months', 445.00, 'novilla', 1);

-- 3 NOVILLAS JERSEY
INSERT INTO animales (arete, nombre, raza, sexo, fecha_nacimiento, peso_actual, estado, finca_id) VALUES
  ('3008', 'Gema',     'Jersey', 'H', CURRENT_DATE - INTERVAL '9 months',  235.00, 'novilla', 1),
  ('3009', 'Harmonía', 'Jersey', 'H', CURRENT_DATE - INTERVAL '13 months', 260.00, 'novilla', 1),
  ('3010', 'Iris',     'Jersey', 'H', CURRENT_DATE - INTERVAL '17 months', 285.00, 'novilla', 1);

-- 4 TERNERAS HOLSTEIN
INSERT INTO animales (arete, nombre, raza, sexo, fecha_nacimiento, peso_actual, estado, finca_id) VALUES
  ('4001', 'Gotita',   'Holstein', 'H', CURRENT_DATE - INTERVAL '5 months', 145.00, 'ternera', 1),
  ('4002', 'Copito',   'Holstein', 'H', CURRENT_DATE - INTERVAL '3 months',  95.00, 'ternera', 1),
  ('4003', 'Lucerito', 'Holstein', 'H', CURRENT_DATE - INTERVAL '1 month',   60.00, 'ternera', 1),
  ('4004', 'Chispita', 'Holstein', 'H', CURRENT_DATE - INTERVAL '2 days',    38.00, 'ternera', 1);

-- 2 TERNERAS JERSEY
INSERT INTO animales (arete, nombre, raza, sexo, fecha_nacimiento, peso_actual, estado, finca_id) VALUES
  ('4005', 'Abeja',    'Jersey', 'H', CURRENT_DATE - INTERVAL '4 months', 110.00, 'ternera', 1),
  ('4006', 'Canelita', 'Jersey', 'H', CURRENT_DATE - INTERVAL '15 days',   32.00, 'ternera', 1);