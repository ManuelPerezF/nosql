## 1. Volviendo a empezar

Durante la implementación me di cuenta de que en algunas partes sí guardé datos ya listos para mostrarse, como el nombre del género en las películas, pero en otras solo guardé IDs, como en el caso de los actores. Eso provocó que la interfaz mostrara información de forma desigual: algunos datos se veían claros y otros aparecían solo como números.

Por lo que, si quisiera iniciar de nuevo, lo haría más enfocado en la experiencia de cómo se visualiza la información, y no solo en cómo se va a guardar en las colecciones.

---

## 2. La conversación con tu modelo

Creo que en SQL hubiera sido una experiencia más sencilla y directa, porque con el uso de JOINS se podrían haber obtenido en una sola consulta los nombres de los usuarios, las películas y los datos de cada interacción.

Sin embargo, considero que el problema no fue principalmente de usar el modelo noSQL, sino la forma en que modele las colecciones de mongoDB.

Lo que me lleva a creer que a diferencia de SQL en noSQL es necesario diseñar en base a la forma en que se van a acceder y consultar los datos en vez de como se guardan.

---

## 3. La pregunta honesta

Para la base de datos de MovieStream, que hemos trabajado durante el semestre, considero que NoSQL no fue una mejor opción que SQL. Aunque MongoDB fue útil para entender cómo funciona el modelado  y cómo se manejan decisiones como embeber o referenciar información, la estructura del proyecto tenía muchas relaciones entre usuarios, películas, géneros, actores e interacciones. 

Por eso, creo que SQL habría sido más cómodo y práctico, especialmente al momento de mostrar información completa en la interfaz. Con JOINs, habría sido más sencillo obtener en una sola consulta datos relacionados.

Mi conclusión es que NoSQL no fue la opción más eficiente para MovieStream, pero sí me ayudo para aprender otro enfoque de diseño de bases de datos. Me ayudó a comprender mejor cuándo conviene embeber datos, cuándo referenciarlos y qué consecuencias tienen esas decisiones al momento de consultar la información. Al final como estudiante de programacion esto me ayuda para futuros proyectos, donde se necesite una forma distinta de almacenar y consultar datos.