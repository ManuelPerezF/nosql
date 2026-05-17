# 1. Modelo documental de MovieStream

---

# Colecciones propuestas

El modelo final queda compuesto por las siguientes colecciones principales:

1. `users`
2. `movies`
3. `genres`
4. `actors`
5. `interactions`

---

# Decisiones de modelado

## 1. Users e Interactions

### Decisión

Referenciar.

### Dirección

La colección `interactions` guarda el `user_id`.

### Justificación

Un usuario puede tener muchas interacciones (vistas, ratings, compras).  
Embeber todas las interacciones dentro del documento del usuario provocaría crecimiento excesivo.

Por esta razón:

- `users` almacena información del usuario
- `interactions` almacena eventos o actividades relacionadas

---

## 2. Movies e Interactions

### Decisión

Referenciar.

### Dirección

La colección `interactions` guarda el `movie_id`.

### Justificación

Una película puede ser visualizada o comprada miles de veces.

Se decidió:

- mantener películas en `movies`
- guardar únicamente referencias en `interactions`

---

## 3. Genres y Movies

### Decisión

Referenciar.

### Dirección

`movies` guarda:

- `genre_id`
- `genre_name`

### Justificación

Los géneros se utilizan constantemente en reportes y filtros.

Guardar también `genre_name` dentro de `movies`:

- facilita consultas
- evita múltiples `$lookup`
- mejora rendimiento en agregaciones

---

## 4. Actors y Movies

### Decisión

Embeber referencias simples.

### Dirección

`movies` almacena un arreglo de `actor_ids`.

### Justificación

Guardar los identificadores de actores dentro de la película simplifica las consultas relacionadas con casting y reduce joins innecesarios.

