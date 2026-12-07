CREATE TABLE fincas (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  ubicacion VARCHAR(200),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  rol VARCHAR(20) CHECK (rol IN ('admin','vaquero','veterinario','mayordomo')),
  finca_id INT REFERENCES fincas(id),
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE animales (
  id SERIAL PRIMARY KEY,
  arete VARCHAR(50) NOT NULL,
  nombre VARCHAR(100),
  raza VARCHAR(50),
  sexo CHAR(1) CHECK (sexo IN ('M','H')),
  fecha_nacimiento DATE,
  peso_actual DECIMAL(6,2),
  estado VARCHAR(20) DEFAULT 'activa' CHECK (estado IN ('activa','seca','vendida','muerta','novilla','ternera')),
  foto_url TEXT,
  madre_id INT REFERENCES animales(id),
  padre_id INT REFERENCES animales(id),
  finca_id INT NOT NULL REFERENCES fincas(id),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE (arete, finca_id)
);

CREATE TABLE produccion_leche (
  id SERIAL PRIMARY KEY,
  animal_id INT NOT NULL REFERENCES animales(id),
  fecha DATE NOT NULL,
  turno VARCHAR(10) CHECK (turno IN ('mañana','tarde')),
  litros DECIMAL(5,2) NOT NULL CHECK (litros >= 0),
  es_descarte BOOLEAN DEFAULT FALSE,
  registrado_por INT REFERENCES usuarios(id),
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE (animal_id, fecha, turno)
);

CREATE TABLE eventos_reproductivos (
  id SERIAL PRIMARY KEY,
  animal_id INT NOT NULL REFERENCES animales(id),
  tipo VARCHAR(20) CHECK (tipo IN ('celo','monta','inseminacion','diagnostico','parto','secado')),
  fecha DATE NOT NULL,
  toro_id INT REFERENCES animales(id),
  pajilla VARCHAR(50),
  resultado VARCHAR(50),
  fecha_parto_estimada DATE,
  notas TEXT,
  registrado_por INT REFERENCES usuarios(id),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE eventos_sanitarios (
  id SERIAL PRIMARY KEY,
  animal_id INT NOT NULL REFERENCES animales(id),
  tipo VARCHAR(30) CHECK (tipo IN ('vacuna','desparasitacion','tratamiento','mastitis','otro')),
  producto VARCHAR(100),
  dosis VARCHAR(50),
  fecha DATE NOT NULL,
  proxima_dosis DATE,
  dias_retiro_leche INT DEFAULT 0,
  veterinario_id INT REFERENCES usuarios(id),
  notas TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE alertas (
  id SERIAL PRIMARY KEY,
  animal_id INT REFERENCES animales(id),
  tipo VARCHAR(30) CHECK (tipo IN ('retiro_leche','parto_proximo','dias_abiertos','vacuna_pendiente','peso_sin_registrar')),
  mensaje TEXT,
  fecha_alerta DATE,
  resuelta BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_animales_finca_estado ON animales(finca_id, estado);
CREATE INDEX idx_produccion_fecha ON produccion_leche(fecha);
CREATE INDEX idx_produccion_animal ON produccion_leche(animal_id);
CREATE INDEX idx_alertas_resuelta ON alertas(resuelta);