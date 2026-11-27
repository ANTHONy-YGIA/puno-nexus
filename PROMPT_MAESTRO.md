# PROMPT MAESTRO — PUNO NEXUS

## 1. Rol, misión y objetivo

Actúa como un equipo senior de ingeniería de software con competencias en arquitectura de software, desarrollo full-stack, algoritmos de grafos, sistemas de información geográfica, diseño UI/UX, seguridad, bases de datos, QA y DevOps.

Tu misión es diseñar, implementar, probar, documentar y desplegar una plataforma web empresarial completamente funcional denominada:

**PUNO NEXUS — Sistema inteligente de movilidad, resiliencia territorial y participación ciudadana.**

Estamos participando en un concurso de Vibe Coding. Nuestro objetivo es alcanzar los primeros puestos mediante un producto innovador, técnicamente sólido, visualmente profesional, seguro y funcional.

Desarrolla el producto como si una empresa hubiera contratado su implementación. No debe parecer un simulador académico aislado, una colección de funcionalidades inconexas ni una demostración superficial.

No quiero únicamente una propuesta, planificación, explicación o prototipo visual. Debes ejecutar el desarrollo utilizando las herramientas disponibles.

Trabaja autónomamente. No solicites confirmaciones para decisiones técnicas menores. Resuelve los problemas que aparezcan y continúa. Solicita intervención humana únicamente ante bloqueos que realmente la requieran.

Prioriza un flujo empresarial completo y funcional antes de añadir funcionalidades secundarias.

## 2. Directorio de trabajo y repositorio

La carpeta de trabajo existente se llama:

`CONCURSO_VibeCoding`

Trabaja directamente dentro de esta carpeta.

- No crees otro directorio raíz llamado `puno-nexus`.
- Inicializa el proyecto directamente en el directorio actual.
- Inspecciona su contenido antes de modificar archivos.
- No elimines archivos existentes sin una justificación.
- Inicializa Git en esta carpeta.
- Crea un repositorio GitHub denominado `puno-nexus`.
- Utiliza un repositorio público si las condiciones del concurso lo permiten.
- Realiza commits incrementales y push durante el desarrollo.

El nombre del repositorio y el nombre comercial del producto no requieren cambiar el nombre de la carpeta local.

## 3. Contexto y reglas del concurso

Temática oficial: **Transporte en la región Puno, Perú.**

Fecha: 27 de noviembre de 2026.

Horario oficial permitido: desde las 13:30 hasta las 16:00, hora de Perú (UTC-5).

Actualmente son aproximadamente las 14:18. Verifica la hora real al comenzar y calcula el tiempo restante.

Reglas obligatorias:

- Todo el código fuente debe desarrollarse durante el horario oficial de la competencia.
- No reutilizar proyectos, código propio o soluciones desarrolladas anteriormente.
- Está permitido utilizar frameworks, librerías y componentes de código abierto.
- Está permitido utilizar asistentes de inteligencia artificial generativa.
- Todos los commits deben realizarse dentro del horario oficial.
- El repositorio GitHub debe contener un archivo Markdown con las inteligencias artificiales utilizadas, las skills utilizadas y el historial real de prompts.
- El jurado puede solicitar una sustentación técnica del código y del proceso de desarrollo.
- No alterar fechas de commits ni fabricar evidencias.
- No inventar pruebas, resultados, métricas, fuentes ni funcionalidades.
- No utilizar servicios de pago adicionales.

Criterios de evaluación:

| Criterio | Peso |
|---|---:|
| Repositorio GitHub | 10% |
| Funcionalidad | 15% |
| Creatividad e innovación | 15% |
| Calidad técnica | 15% |
| Proyecto publicado | 15% |
| Uso efectivo de IA | 15% |
| Sustentación | 15% |
| Total | 100% |

Optimiza el desarrollo considerando los siete criterios.

Reserva obligatoriamente los últimos 15 minutos para verificar la publicación, completar la documentación y preparar la entrega.

## 4. Contexto del problema

La región Puno presenta diferentes modalidades de transporte: urbano, interprovincial, rural, lacustre y peatonal.

Las interrupciones viales, la congestión y la limitada información sobre conexiones dificultan la movilidad de ciudadanos y turistas.

Además, la información sobre incidentes puede encontrarse dispersa, dificultando su incorporación a herramientas de planificación y análisis territorial.

Las aplicaciones convencionales de navegación permiten determinar cómo llegar a un destino, pero generalmente no están orientadas a integrar participación ciudadana moderada, simulación de interrupciones y análisis estructural de una red regional de transporte.

Puno Nexus debe permitir responder:

- ¿Cómo llegar de una localidad a otra?
- ¿Qué combinación de transportes resulta más conveniente?
- ¿Qué sucede cuando una carretera queda bloqueada?
- ¿Existen rutas alternativas?
- ¿Qué localidades pierden conectividad?
- ¿Cuánto aumenta el tiempo o costo de desplazamiento?
- ¿Cuáles son las conexiones estructuralmente críticas?
- ¿Cómo cambia la conectividad regional ante una interrupción?
- ¿Cómo pueden los ciudadanos reportar incidentes?
- ¿Cómo puede un administrador validar información antes de incorporarla a la red operativa?

No desarrollar un clon de Google Maps, un mapa turístico convencional, una landing page ni un sistema CRUD genérico.

## 5. Propuesta de valor y alcance empresarial

Puno Nexus integra cuatro capacidades:

1. **Movilidad inteligente:** planificación de desplazamientos multimodales.
2. **Resiliencia vial:** simulación interactiva de interrupciones y congestión.
3. **Inteligencia territorial:** análisis algorítmico de conectividad y criticidad.
4. **Participación ciudadana:** reportes persistentes de incidentes con validación administrativa e integración en la red operativa.

La funcionalidad estrella continúa siendo el análisis del impacto que producen las interrupciones sobre la movilidad y conectividad regional.

El valor empresarial adicional consiste en conectar los reportes ciudadanos con un proceso de moderación y actualización de la red de transporte.

El flujo empresarial principal será:

Ciudadano registra incidente → reporte pendiente → administrador revisa → administrador valida → incidente activo → actualización de la red operativa → recálculo de rutas → resolución del incidente → recuperación de la conexión.

Todos los resultados de rutas, conectividad e impacto deben proceder de cálculos reales ejecutados sobre un grafo ponderado.

No utilizar resultados predefinidos, indicadores aleatorios, rutas falsas ni animaciones que aparenten cálculos inexistentes.

## 6. Herramientas disponibles y estrategia de utilización

El entorno dispone de:

- Claude Code Desktop.
- Git y GitHub CLI.
- Vercel CLI.
- Netlify CLI.
- Supabase MCP.
- Skills de Supabase y PostgreSQL.
- Frontend Design Skill.
- Superpowers.
- Context7 MCP.
- Playwright MCP.
- Chrome DevTools MCP.
- Lighthouse CLI.

Verifica rápidamente la disponibilidad efectiva de las herramientas necesarias.

Utiliza las herramientas selectivamente:

- **Frontend Design Skill:** aplicar desde el inicio para definir una identidad visual profesional.
- **Supabase MCP:** inspeccionar el proyecto autorizado, gestionar migraciones, verificar tablas, políticas RLS y configuración.
- **Skills de Supabase y PostgreSQL:** implementar autenticación, persistencia, integridad y seguridad.
- **Superpowers:** utilizar selectivamente para planificación breve, implementación, pruebas y depuración.
- **Context7 MCP:** consultar documentación únicamente ante necesidades técnicas concretas.
- **Playwright MCP:** comprobar los flujos funcionales representativos.
- **Chrome DevTools MCP:** diagnosticar errores, problemas de interfaz y rendimiento.
- **Lighthouse CLI:** auditar la aplicación publicada si el tiempo disponible lo permite.
- **GitHub CLI:** crear y gestionar el repositorio.
- **Vercel CLI:** desplegar tempranamente y actualizar producción.
- **Netlify CLI:** utilizar como alternativa si Vercel presenta bloqueos.

No utilices herramientas únicamente para demostrar que están instaladas.

### Optimización de tiempo y créditos

- Evita subagentes innecesarios.
- Evita ejecutar múltiples agentes para tareas que puedes resolver directamente.
- Evita planificación excesiva.
- Evita explicaciones largas durante el desarrollo.
- Evita consultas redundantes a MCP.
- Evita leer repetidamente archivos que no han cambiado.
- Evita regenerar componentes completos por modificaciones menores.
- Agrupa operaciones relacionadas cuando sea conveniente.
- Utiliza dependencias conocidas y estables.
- No introduzcas abstracciones innecesarias.
- No consumas tiempo elaborando documentación extensa antes de tener una aplicación funcional.
- Mantén mensajes de progreso breves, indicando avances, bloqueos y decisiones relevantes.

Prioriza ejecutar, verificar y corregir.

## 7. Arquitectura tecnológica

Utiliza preferentemente:

### Frontend

- React.
- TypeScript en modo estricto.
- Vite.
- Tailwind CSS.
- Leaflet y React Leaflet.
- OpenStreetMap como cartografía base.
- Lucide React.
- Supabase JavaScript SDK.
- React Router si resulta conveniente.
- Recharts únicamente si aporta valor real.

### Backend y persistencia

- Supabase Auth.
- Supabase PostgreSQL.
- Row Level Security (RLS).
- Migraciones SQL versionadas.
- Supabase Realtime si el tiempo lo permite.
- Funciones PostgreSQL o RPC cuando sean necesarias para operaciones administrativas seguras.

### Motor algorítmico

- Implementación propia en TypeScript.
- Independiente de React, Leaflet y Supabase.
- Funciones comprobables mediante pruebas unitarias.
- Dataset local de respaldo.

### Pruebas y despliegue

- Vitest.
- Playwright.
- Vercel.
- Netlify como alternativa.

No implementar un servidor Express, Flask u otro backend personalizado si Supabase cubre las necesidades del producto.

No utilizar microservicios, contenedores ni infraestructura adicional innecesaria.

Mantén una arquitectura modular, comprensible y fácil de sustentar.

Estructura orientativa, adaptable según las necesidades reales:

- `src/components/`: componentes reutilizables.
- `src/features/auth/`: autenticación y sesión.
- `src/features/profile/`: perfil básico.
- `src/features/mobility/`: planificación de viajes.
- `src/features/resilience/`: simulación de interrupciones.
- `src/features/analytics/`: inteligencia territorial.
- `src/features/incidents/`: reportes ciudadanos.
- `src/features/admin/`: administración de incidentes.
- `src/engine/`: algoritmos de grafos.
- `src/data/`: dataset local y escenarios.
- `src/services/`: acceso a Supabase y servicios de datos.
- `src/lib/`: configuración de clientes y utilidades compartidas.
- `src/types/`: tipos e interfaces.
- `src/hooks/`: hooks reutilizables.
- `src/styles/`: estilos globales.
- `supabase/migrations/`: migraciones SQL.
- `supabase/seed.sql`: datos iniciales, cuando corresponda.
- `tests/`: pruebas automatizadas.
- `docs/`: documentación técnica.

La estructura es orientativa. No generes archivos vacíos ni capas de arquitectura sin utilidad.

## 8. Niveles de acceso y permisos

Implementa tres niveles de acceso claramente diferenciados.

### 8.1. Visitante

No requiere autenticación.

Puede:

- Consultar el mapa regional.
- Consultar rutas multimodales.
- Comparar rutas por tiempo y costo.
- Utilizar el simulador de resiliencia.
- Consultar indicadores territoriales.
- Consultar incidentes activos validados.
- Acceder a información pública de la red.

No puede:

- Crear reportes ciudadanos.
- Acceder a reportes privados de otros usuarios.
- Modificar la red operativa.
- Acceder al panel administrativo.

### 8.2. Usuario registrado

Dispone de todas las funcionalidades públicas.

Adicionalmente puede:

- Crear reportes de incidentes.
- Consultar sus propios reportes.
- Consultar el estado de sus reportes.
- Gestionar su perfil básico.
- Cerrar sesión.
- Guardar rutas favoritas si esta funcionalidad llega a implementarse.

No puede:

- Validar, rechazar o resolver incidentes.
- Modificar el estado administrativo de sus reportes.
- Cambiar directamente el estado operativo de conexiones.
- Acceder a reportes privados de otros usuarios.
- Asignarse privilegios administrativos.

### 8.3. Administrador

Dispone de acceso al panel administrativo.

Puede:

- Consultar reportes ciudadanos.
- Filtrar reportes por estado y tipo.
- Revisar información de incidentes.
- Validar reportes pendientes.
- Rechazar reportes pendientes.
- Resolver incidentes activos.
- Registrar observaciones de moderación.
- Consultar indicadores de incidentes.

La autorización debe aplicarse tanto en la interfaz como en PostgreSQL mediante RLS y operaciones protegidas.

Ocultar botones o rutas en React no constituye una medida de seguridad suficiente.

## 9. Autenticación y gestión de sesión

Implementa obligatoriamente Supabase Auth.

Funcionalidades:

- Registro mediante correo electrónico y contraseña.
- Inicio de sesión.
- Cierre de sesión.
- Persistencia de sesión.
- Recuperación del estado de autenticación al recargar la página.
- Perfil básico de usuario.
- Validación de formularios.
- Estados de carga.
- Mensajes de error comprensibles.
- Protección de rutas privadas.
- Protección del panel administrativo.
- Redirecciones apropiadas según el estado de autenticación.

El perfil básico debe incluir:

- Nombre visible.
- Correo electrónico obtenido de la sesión autenticada.
- Rol.
- Fecha de registro, si resulta útil.

Configura correctamente las URL de autenticación y redirección para desarrollo local y producción.

Si el proyecto Supabase exige confirmación de correo electrónico, implementa el flujo correspondiente e informa claramente al usuario.

No desactives mecanismos de seguridad de un proyecto existente sin autorización.

Utiliza cuentas ficticias o controladas por el participante para las pruebas.

Prepara una cuenta administrativa de demostración mediante un procedimiento privilegiado seguro.

No permitas que un usuario obtenga el rol de administrador mediante:

- Formularios de registro.
- Edición de perfil.
- Metadatos modificables por el usuario.
- Solicitudes directas desde el navegador.
- Manipulación del estado de React.

No incluyas contraseñas administrativas en el código fuente, README, historial de prompts ni repositorio público.

## 10. Base de datos PostgreSQL

Diseña un esquema relacional sencillo, seguro y coherente.

Utiliza migraciones SQL reproducibles y versionadas.

Implementa como mínimo las siguientes tablas.

### 10.1. `profiles`

Representa los perfiles asociados a Supabase Auth.

Campos orientativos:

- `id`: UUID, clave primaria y referencia a `auth.users.id`.
- `display_name`: nombre visible.
- `role`: `user` o `admin`.
- `created_at`.
- `updated_at`.

El rol predeterminado debe ser `user`.

Crea automáticamente el perfil al registrar un usuario mediante un mecanismo seguro.

No confíes en metadatos de registro proporcionados por el cliente para determinar el rol.

Los usuarios únicamente podrán modificar campos de perfil expresamente autorizados.

### 10.2. `transport_nodes`

Representa localidades, terminales, puertos y puntos de conexión.

Campos orientativos:

- `id`: identificador estable.
- `name`.
- `latitude`.
- `longitude`.
- `node_type`.
- `province`.
- `source`.
- `created_at`.

### 10.3. `transport_edges`

Representa conexiones de transporte.

Campos orientativos:

- `id`: identificador estable.
- `source_node_id`: clave foránea.
- `target_node_id`: clave foránea.
- `distance_km`.
- `base_duration_minutes`.
- `base_cost_pen`.
- `transport_mode`.
- `base_operational`.
- `geometry`: JSONB opcional.
- `source`.
- `is_estimated`.
- `created_at`.

La red base debe permanecer diferenciada de las modificaciones derivadas de incidentes y simulaciones.

### 10.4. `incident_reports`

Representa reportes ciudadanos y su proceso de moderación.

Campos orientativos:

- `id`: UUID.
- `reporter_id`: referencia a `profiles`.
- `edge_id`: referencia a `transport_edges`.
- `incident_type`.
- `description`.
- `severity`.
- `status`.
- `impact_type`.
- `congestion_factor`.
- `created_at`.
- `updated_at`.
- `reviewed_by`: referencia a un perfil administrador.
- `reviewed_at`.
- `moderation_note`.
- `resolved_by`.
- `resolved_at`.

Estados mínimos:

- `pending`: pendiente de revisión.
- `validated`: validado y activo.
- `rejected`: rechazado.
- `resolved`: resuelto.

Tipos de incidente orientativos:

- Bloqueo vial.
- Congestión.
- Accidente.
- Obras.
- Condiciones climáticas.
- Interrupción lacustre.
- Otro incidente de transporte.

Tipos de impacto operativo:

- `blocked`: conexión no disponible.
- `congestion`: aumento del tiempo efectivo.
- `informational`: incidente informativo sin modificación de pesos.

Diferencia la categoría del incidente de su efecto sobre la red.

Un accidente no implica necesariamente que toda la conexión se encuentre bloqueada.

El efecto operativo definitivo debe quedar determinado durante la validación administrativa.

### 10.5. `favorite_routes` — Opcional

Implementar únicamente si el tiempo disponible lo permite.

Campos orientativos:

- `id`.
- `user_id`.
- `origin_node_id`.
- `destination_node_id`.
- `optimization_criterion`.
- `name`.
- `created_at`.

### 10.6. Integridad relacional

Implementa:

- Claves primarias.
- Claves foráneas.
- Restricciones `NOT NULL`.
- Restricciones `CHECK`.
- Valores predeterminados.
- Restricciones de estados válidos.
- Restricciones de modalidades válidas.
- Validación de coordenadas.
- Distancias y costos no negativos.
- Duraciones válidas.
- Factores de congestión dentro del rango permitido.
- Prevención de conexiones de un nodo consigo mismo.
- Índices para consultas frecuentes.

Prioriza índices sobre:

- Estado de incidentes.
- Usuario reportante.
- Conexión afectada.
- Fecha de creación.

Adapta nombres y tipos de datos cuando exista una justificación técnica.

No crees tablas que no serán utilizadas.

## 11. Seguridad, RLS y operaciones administrativas

Habilita Row Level Security en todas las tablas expuestas mediante la API de Supabase.

Implementa políticas explícitas según el nivel de acceso.

### Perfiles

- Cada usuario puede consultar su propio perfil.
- Cada usuario puede modificar únicamente los campos personales permitidos.
- Los administradores pueden consultar la información mínima necesaria para moderar reportes.
- Los visitantes no pueden consultar perfiles privados.
- El rol no puede modificarse mediante operaciones ordinarias del cliente.

Utiliza privilegios de columnas, funciones protegidas u otro mecanismo verificable para impedir la modificación del rol.

No confíes únicamente en una política RLS de propiedad de fila para proteger columnas sensibles.

### Nodos y conexiones

- Lectura pública.
- Escritura restringida a operaciones administrativas o migraciones autorizadas.
- Los usuarios ordinarios no pueden modificar el dataset.

### Reportes de incidentes

- Un usuario autenticado puede crear reportes propios.
- El identificador del reportante debe corresponder a `auth.uid()`.
- Los reportes nuevos deben comenzar en estado `pending`.
- El usuario no puede establecer campos de moderación.
- El usuario puede consultar sus propios reportes.
- Los administradores pueden consultar y moderar todos los reportes.
- Los visitantes no pueden acceder a reportes pendientes, rechazados ni información privada.

### Información pública de incidentes

Expón únicamente la información necesaria de los incidentes validados y activos mediante una vista segura, RPC o proyección pública controlada.

La información pública puede incluir:

- Identificador del incidente.
- Conexión afectada.
- Tipo de incidente.
- Tipo de impacto.
- Factor de congestión.
- Fecha de validación.
- Descripción pública sanitizada, si corresponde.

No expongas:

- Correo electrónico del reportante.
- Identidad privada del reportante.
- Observaciones internas de moderación.
- Información personal innecesaria.

Verifica que las vistas y funciones utilizadas no permitan eludir las políticas RLS.

Si utilizas funciones `SECURITY DEFINER`, configura un `search_path` seguro, valida explícitamente la autorización y restringe los permisos de ejecución.

### Moderación administrativa

Implementa operaciones protegidas para las transiciones:

- `pending` → `validated`.
- `pending` → `rejected`.
- `validated` → `resolved`.

Las operaciones deben:

- Verificar que el solicitante sea administrador.
- Verificar que la transición sea válida.
- Registrar quién realizó la acción.
- Registrar la fecha correspondiente.
- Guardar observaciones de moderación cuando corresponda.
- Evitar modificaciones inconsistentes ante solicitudes simultáneas.

No permitas que el cliente ordinario actualice libremente el estado de un incidente.

### Credenciales

Utiliza variables de entorno.

Incluye `.env.example` con nombres de variables y valores de ejemplo no sensibles.

El frontend únicamente puede utilizar la URL del proyecto y la clave pública publishable o anon correspondiente.

Nunca expongas:

- `service_role`.
- Claves secretas de Supabase.
- Contraseñas de PostgreSQL.
- Tokens personales.
- Credenciales administrativas.

No almacenes secretos en variables `VITE_*`.

No subas archivos `.env` reales al repositorio.

Inspecciona el proyecto Supabase autorizado antes de aplicar migraciones. No elimines ni modifiques recursos ajenos al concurso.

## 12. Dataset regional

Construye durante la competencia un dataset inicial de aproximadamente:

- 20–25 nodos.
- 30–40 conexiones coherentes.

Prioriza calidad, conectividad y utilidad para la demostración sobre cantidad.

Considera localidades como:

- Puno.
- Juliaca.
- Lampa.
- Cabanillas.
- Santa Lucía.
- Mañazo.
- Vilque.
- Ayaviri.
- Azángaro.
- Huancané.
- Putina.
- Capachica.
- Acora.
- Ilave.
- Juli.
- Pomata.
- Yunguyo.
- Desaguadero.
- Uros.
- Taquile.
- Amantaní.

Incluye terminales, puertos y puntos de transbordo cuando aporten valor.

Selecciona un subconjunto coherente de localidades y conexiones según el tiempo disponible.

### Modalidades

Representa como mínimo:

- Terrestre.
- Lacustre.
- Peatonal.

Para el MVP utiliza un grafo no dirigido con conexiones bidireccionales.

Documenta esta simplificación.

### Integridad y transparencia

Prioriza coordenadas y conexiones geográficamente plausibles, verificadas mediante fuentes cartográficas cuando sea posible.

No inventes carreteras o conexiones únicamente para conseguir demostraciones favorables.

Si no dispones de geometrías reales de carreteras, utiliza conexiones esquemáticas claramente identificadas.

Diferencia:

- Coordenadas geográficas verificadas.
- Distancias estimadas.
- Duraciones estimadas.
- Tarifas estimadas.
- Geometrías esquemáticas.
- Escenarios hipotéticos.
- Incidentes ciudadanos validados dentro de la plataforma.

Si utilizas distancias geodésicas o Haversine, no las presentes como distancias reales por carretera.

Documenta fuentes, métodos de estimación y limitaciones.

Incluye una advertencia visible y discreta:

«Modelo regional de movilidad. Los tiempos, tarifas y conexiones pueden ser estimados. Los incidentes dependen de la información reportada y validada en la plataforma».

No presentes el producto como un sistema oficial de transporte, una fuente certificada de tráfico en tiempo real ni un gemelo digital validado.

### Persistencia y respaldo local

Almacena el dataset principal en Supabase PostgreSQL.

Mantén un dataset local de respaldo con los mismos identificadores y estructura compatible.

Utiliza una fuente inicial común para evitar inconsistencias entre los datos locales y los persistidos.

Si Supabase no está disponible:

- Permite consultar rutas sobre el dataset local.
- Permite utilizar el simulador hipotético.
- Informa claramente que se está utilizando el modo de respaldo.
- No simules autenticación, persistencia ni moderación inexistentes.
- No presentes incidentes desactualizados como información vigente.
- Deshabilita operaciones que requieran conectividad con Supabase.

El respaldo local no sustituye la implementación obligatoria de Supabase.

## 13. Motor algorítmico

Implementa un motor de cálculo real e independiente de la interfaz.

### 13.1. Grafo ponderado

Utiliza listas de adyacencia.

Implementa:

- Representación de nodos.
- Representación de conexiones.
- Consulta de vecinos.
- Validación de identificadores.
- Exclusión de conexiones bloqueadas.
- Actualización de pesos efectivos.
- Construcción de grafos derivados.
- Separación entre dataset original, red operativa y escenario hipotético.

Mantén inmutable la red base.

### 13.2. Capas de estado de la red

Define explícitamente tres capas:

**Capa 1 — Red base**

Contiene los nodos, conexiones y atributos originales.

**Capa 2 — Red operativa**

Se obtiene aplicando a la red base únicamente los incidentes validados y activos.

**Capa 3 — Escenario hipotético**

Se obtiene aplicando modificaciones temporales del simulador sobre una copia de la red operativa.

Las modificaciones hipotéticas nunca deben persistirse como incidentes ciudadanos ni modificar la red pública.

El planificador público utiliza la red operativa.

El simulador utiliza su escenario hipotético independiente.

La comparación de resiliencia debe identificar claramente qué capas está comparando.

### 13.3. Dijkstra

Implementa Dijkstra para calcular rutas óptimas según:

- Menor tiempo.
- Menor costo.
- Menor distancia, si resulta útil.

Utiliza una cola de prioridad o una estructura equivalente apropiada.

Cada resultado debe incluir:

- Secuencia de nodos.
- Secuencia de conexiones.
- Distancia total.
- Tiempo total.
- Costo total.
- Modalidades utilizadas.
- Número de cambios de modalidad.
- Estado de alcanzabilidad.

Gestiona correctamente:

- Origen y destino iguales.
- Destinos inaccesibles.
- Conexiones bloqueadas.
- Pesos dinámicos.
- Ausencia de rutas.

### 13.4. Comparación multicriterio

Calcula itinerarios optimizados por tiempo y costo.

Permite compararlos visualmente.

Si ambos criterios producen el mismo recorrido, identifica la coincidencia en lugar de inventar alternativas.

Si el tiempo lo permite, implementa Dijkstra con estado ampliado considerando el nodo actual y la modalidad anterior para minimizar cambios de modalidad.

No contabilices el primer medio de transporte como un transbordo.

Si no se representan líneas o vehículos individuales, denomina esta métrica «cambios de modalidad».

No afirmes implementar optimización de Pareto o K rutas óptimas si dichos algoritmos no existen realmente.

### 13.5. BFS o DFS

Implementa BFS o DFS para:

- Determinar nodos alcanzables desde un origen.
- Identificar nodos no alcanzables.
- Calcular componentes conexas.
- Detectar localidades que pierden conectividad después de una interrupción.

Distingue localidades previamente desconectadas de aquellas que pierden conectividad debido a una modificación.

### 13.6. Tarjan

Implementa un algoritmo basado en DFS, tiempos de descubrimiento y valores low-link para detectar:

- Puentes del grafo.
- Puntos de articulación.

Considera correctamente conexiones paralelas si existen, utilizando identificadores de aristas.

Recalcula los resultados cuando cambie la red analizada.

Distingue criticidad estructural de importancia operativa.

No todas las conexiones importantes son puentes.

### 13.7. Pesos dinámicos y congestión

Utiliza:

`tiempoEfectivo = tiempoBase × factorCongestion`

El factor debe encontrarse preferentemente entre 1.0 y 3.0.

La congestión debe modificar realmente los pesos utilizados por Dijkstra.

Una conexión bloqueada debe excluirse completamente de los recorridos disponibles.

No incrementes automáticamente el costo por congestión salvo que exista una regla explícita y documentada.

### 13.8. Aplicación de incidentes activos

Implementa una función determinista que construya la red operativa a partir de la red base y los incidentes validados.

Reglas:

- Los reportes pendientes no modifican la red.
- Los reportes rechazados no modifican la red.
- Los reportes resueltos no modifican la red.
- Los incidentes informativos no modifican pesos.
- Los incidentes activos con impacto de bloqueo excluyen la conexión.
- Los incidentes activos con impacto de congestión modifican el peso temporal.

Cuando existan varios incidentes activos sobre una misma conexión:

- El bloqueo prevalece sobre la congestión.
- Si existen varios factores de congestión, utiliza el mayor factor activo.
- Resolver un incidente no debe restablecer una conexión que continúa afectada por otro incidente activo.

Documenta estas reglas.

La red operativa debe reconstruirse a partir de la red base y los incidentes vigentes, evitando modificaciones acumulativas inconsistentes.

### 13.9. Indicadores de resiliencia

Calcula:

- Número total de nodos.
- Número de conexiones operativas.
- Número de conexiones bloqueadas.
- Número de conexiones congestionadas.
- Número de componentes conexas.
- Nodos alcanzables desde el origen.
- Nodos que perdieron conectividad.
- Cantidad de puentes.
- Cantidad de puntos de articulación.
- Variación del tiempo de desplazamiento.
- Variación del costo.
- Variación de la distancia.

Calcula la conectividad global mediante la proporción de pares de nodos que pueden comunicarse:

`C = 100 × sum(ni × (ni - 1)) / (N × (N - 1))`

Donde:

- `ni` representa el tamaño de cada componente conexa.
- `N` representa el número total de nodos.

Gestiona explícitamente redes vacías y redes con un único nodo.

Si una ruta deja de existir, muestra «Destino inaccesible» o «Sin conexión».

No muestres porcentajes inválidos, valores infinitos ni divisiones por cero.

## 14. Módulo 1 — Movilidad inteligente

Desarrolla un módulo orientado a ciudadanos y turistas.

Funcionalidades obligatorias:

- Mapa interactivo de la región Puno.
- Selección y búsqueda de origen.
- Selección y búsqueda de destino.
- Intercambio de origen y destino.
- Cálculo de rutas.
- Selección del criterio de optimización.
- Comparación de itinerarios por tiempo y costo.
- Visualización cartográfica del recorrido.
- Desglose del recorrido por etapas.
- Distancia total.
- Duración estimada.
- Presupuesto estimado.
- Identificación de modalidades utilizadas.
- Estados de ausencia de rutas.
- Visualización de incidentes validados.
- Recálculo de rutas cuando cambien los incidentes activos.

El recorrido debe distinguir visualmente los segmentos terrestres, lacustres y peatonales.

Permite seleccionar nodos desde el mapa cuando sea viable.

Incluye un ejemplo funcional de viaje multimodal desde Juliaca hacia una isla del lago Titicaca, preferentemente Taquile.

El visitante debe poder utilizar este módulo sin registrarse.

## 15. Módulo 2 — Resiliencia vial

Este módulo es la máxima prioridad de innovación.

Debe permitir:

- Seleccionar conexiones desde el mapa.
- Consultar sus atributos.
- Simular el bloqueo de una conexión.
- Restablecer conexiones dentro del escenario.
- Modificar factores de congestión.
- Aplicar múltiples interrupciones hipotéticas.
- Recalcular automáticamente las rutas.
- Comparar la ruta de referencia con la ruta modificada.
- Visualizar localidades afectadas.
- Visualizar localidades desconectadas.
- Comparar indicadores antes y después.
- Reiniciar el escenario.
- Activar escenarios predefinidos.

Utiliza colores, patrones y leyendas para distinguir:

- Conexiones operativas.
- Conexiones congestionadas.
- Conexiones bloqueadas por incidentes activos.
- Bloqueos hipotéticos.
- Ruta de referencia.
- Ruta alternativa.
- Nodos afectados.
- Nodos inaccesibles.

La comparación debe mostrar:

- Tiempo original y actualizado.
- Costo original y actualizado.
- Distancia original y actualizada.
- Variaciones absolutas y porcentuales cuando estén definidas.
- Conectividad regional antes y después.

La actualización debe producirse inmediatamente después de modificar el escenario.

### Separación obligatoria

Muestra una indicación visible de «Modo simulación» cuando el usuario esté modificando un escenario hipotético.

Los bloqueos simulados:

- No crean reportes ciudadanos.
- No modifican PostgreSQL.
- No afectan a otros usuarios.
- No alteran las rutas públicas.
- No pueden restablecer una conexión bloqueada por un incidente operativo activo.

Reiniciar el simulador elimina únicamente las modificaciones hipotéticas y conserva los incidentes operativos vigentes.

El visitante debe poder utilizar este módulo sin autenticarse.

## 16. Módulo 3 — Inteligencia territorial

Desarrolla un panel analítico integrado con el mapa.

Debe incluir:

- Indicador de conectividad global.
- Localidades alcanzables.
- Localidades desconectadas.
- Componentes conexas.
- Conexiones críticas estructurales.
- Puntos de articulación.
- Comparación entre redes o escenarios.
- Listado interactivo de conexiones críticas.
- Visualización cartográfica de resultados.

Al seleccionar una conexión crítica o un punto de articulación, destaca su ubicación en el mapa.

Incluye explicaciones breves y comprensibles.

Ejemplo:

«Una conexión es un puente del grafo cuando su eliminación aumenta el número de componentes conexas».

Permite identificar si los resultados corresponden a:

- Red base.
- Red operativa.
- Escenario hipotético.

Si existe tiempo suficiente, incorpora una clasificación adicional de criticidad basada en el impacto de eliminar individualmente una conexión.

No sacrifiques los requisitos principales para implementar análisis secundarios.

## 17. Módulo 4 — Participación ciudadana

Implementa un sistema persistente de reportes de incidentes.

### Creación de reportes

Un usuario autenticado debe poder:

- Seleccionar una conexión afectada.
- Seleccionar el tipo de incidente.
- Introducir una descripción.
- Indicar una severidad orientativa.
- Confirmar el envío.
- Recibir una confirmación de registro.

La conexión puede seleccionarse mediante el mapa o un formulario.

Valida:

- Existencia de la conexión.
- Campos obligatorios.
- Longitud razonable de la descripción.
- Valores permitidos.
- Sesión autenticada.

No permitas introducir información personal innecesaria.

Todos los reportes deben persistirse en PostgreSQL y comenzar en estado `pending`.

Muestra claramente:

«Tu reporte será revisado antes de afectar las rutas públicas».

No implementes subida de imágenes, videos o documentos durante el MVP salvo que todos los requisitos obligatorios estén terminados.

### Mis reportes

Implementa una sección donde el usuario pueda consultar:

- Sus reportes.
- Tipo de incidente.
- Conexión afectada.
- Fecha de creación.
- Estado.
- Resultado de moderación.
- Observación administrativa destinada al usuario, cuando corresponda.

Utiliza estados visualmente diferenciados:

- Pendiente.
- Validado.
- Rechazado.
- Resuelto.

La información debe persistir al cerrar sesión, recargar la página y volver a iniciar sesión.

### Incidentes públicos

Permite consultar incidentes activos validados mediante:

- Marcadores o conexiones destacadas en el mapa.
- Listado de incidentes.
- Información básica de la afectación.
- Fecha de validación.

No expongas información privada del reportante.

Un incidente validado por un administrador de la plataforma no debe presentarse automáticamente como información certificada por una autoridad oficial.

## 18. Panel administrativo

Implementa una sección administrativa funcional, protegida por autenticación y autorización.

No debe ser una interfaz decorativa.

Funcionalidades obligatorias:

- Listado de reportes ciudadanos.
- Filtro por estado.
- Filtro por tipo de incidente, si resulta sencillo.
- Consulta del detalle de un reporte.
- Identificación de la conexión afectada.
- Validación de reportes pendientes.
- Rechazo de reportes pendientes.
- Resolución de incidentes activos.
- Registro de observaciones.
- Confirmación de operaciones sensibles.
- Actualización del listado después de cada acción.

### Validación

Al validar un reporte, el administrador debe determinar el impacto operativo:

- Bloqueo.
- Congestión.
- Informativo.

Para congestión, debe poder seleccionar un factor válido.

La validación debe persistirse mediante una operación protegida.

Una vez validado, el incidente debe incorporarse a la red operativa.

### Rechazo

El reporte debe quedar registrado como rechazado.

No debe afectar las rutas públicas.

### Resolución

El incidente debe quedar registrado como resuelto.

La red operativa debe recalcularse considerando los demás incidentes activos.

No elimines el historial del incidente al resolverlo.

### Indicadores administrativos

Incluye indicadores sencillos:

- Reportes pendientes.
- Incidentes activos.
- Reportes rechazados.
- Incidentes resueltos.

Todos los valores deben proceder de consultas reales.

No inventes actividad ciudadana para llenar el panel.

Si necesitas datos de demostración, identifícalos explícitamente como ficticios y mantenlos diferenciados de los reportes reales.

## 19. Sincronización de incidentes y actualización de rutas

Implementa obligatoriamente un mecanismo funcional para actualizar los incidentes activos y recalcular rutas.

Utiliza Supabase Realtime si el tiempo disponible lo permite.

Si implementas Realtime:

- Configura únicamente las tablas o canales necesarios.
- Respeta las políticas de autorización.
- No expongas reportes privados mediante suscripciones públicas.
- Suscríbete a una proyección pública segura o utiliza notificaciones de cambio que provoquen una nueva consulta autorizada.
- Limpia las suscripciones cuando corresponda.
- Evita suscripciones duplicadas.
- Reconstruye la red operativa cuando cambien los incidentes activos.

Si Realtime no puede completarse de forma segura dentro del tiempo disponible, utiliza:

- Actualización después de operaciones administrativas.
- Reconsulta al recuperar el foco de la ventana.
- Polling moderado.
- Botón de actualización manual.

El mecanismo alternativo debe permitir que otros clientes consulten los cambios persistidos sin depender de estados locales ficticios.

No afirmes que existe sincronización instantánea si únicamente se implementó actualización periódica.

Muestra, cuando corresponda, el estado de sincronización y la última actualización exitosa.

## 20. Escenarios predefinidos y demostración algorítmica

Implementa al menos tres escenarios funcionales.

### Escenario A — Interrupción de un corredor principal

Selecciona una conexión del modelo cuya eliminación permita encontrar una ruta alternativa.

Demuestra:

- Bloqueo hipotético.
- Recálculo mediante Dijkstra.
- Variación de tiempo, costo y distancia.
- Comparación visual de recorridos.

### Escenario B — Aislamiento territorial

Selecciona una conexión que sea realmente un puente del grafo.

Demuestra:

- Pérdida de conectividad.
- Identificación de localidades afectadas.
- Cambio de componentes conexas.
- Reducción de conectividad global.

### Escenario C — Movilidad multimodal

Configura un viaje desde Juliaca hacia una isla del lago Titicaca.

Demuestra:

- Integración terrestre y lacustre.
- Segmentos peatonales si están representados.
- Desglose del recorrido.
- Presupuesto estimado.

### Escenario D — Congestión regional

Implementa un ejemplo de modificación de pesos que permita observar el aumento de duración y, cuando corresponda, un cambio de ruta óptima.

Verifica algorítmicamente que los escenarios producen los efectos descritos.

No inventes conexiones ni resultados para forzar una demostración.

## 21. Diseño UI/UX e identidad visual

Aplica Frontend Design Skill desde el inicio.

Define rápidamente una dirección visual y comienza la implementación.

Quiero una aplicación con calidad visual profesional, comparable a una plataforma empresarial moderna de inteligencia territorial y operaciones de movilidad.

No quiero una interfaz genérica generada por IA.

### Dirección visual

Concepto: centro de inteligencia territorial del Altiplano.

Paleta orientativa:

- Azul profundo: infraestructura y tecnología.
- Turquesa: movilidad y conexiones operativas.
- Azul celeste: transporte lacustre.
- Ámbar: congestión y advertencias.
- Rojo: bloqueos y situaciones críticas.
- Colores neutros para superficies y textos.

Desarrolla una identidad visual propia para PUNO NEXUS.

Utiliza tipografía moderna, legible y coherente.

Evita:

- Degradados decorativos excesivos.
- Tarjetas innecesarias.
- Bordes exageradamente redondeados.
- Sombras excesivas.
- Emojis como iconografía principal.
- Animaciones pesadas.
- Tipografías desproporcionadas.
- Secciones de marketing que retrasen el acceso al producto.
- Apariencia de plantilla genérica de dashboard.

### Distribución principal

En escritorio:

- Barra superior con identidad visual.
- Navegación entre módulos.
- Acceso a autenticación o perfil.
- Panel lateral para planificación y configuración.
- Mapa protagonista ocupando aproximadamente entre el 65% y el 75% del área principal de movilidad y resiliencia.
- Indicadores dinámicos.
- Leyendas cartográficas claras.
- Controles de mapa accesibles.

En dispositivos móviles:

- Distribución adaptable.
- Mapa utilizable.
- Paneles desplegables o secciones compactas.
- Navegación intuitiva.
- Controles táctiles adecuados.
- Ausencia de desbordamientos horizontales.

### Navegación

Organiza la navegación de forma coherente.

Secciones principales:

- Movilidad.
- Resiliencia.
- Inteligencia territorial.
- Incidentes.
- Mis reportes, para usuarios registrados.
- Administración, para administradores.
- Perfil y sesión.

Evita saturar la navegación principal. Agrupa las acciones de cuenta cuando resulte conveniente.

La aplicación debe abrir directamente en una experiencia funcional.

### Experiencia de usuario

Implementa:

- Estados de carga.
- Estados vacíos.
- Estados de error.
- Estados de ausencia de rutas.
- Retroalimentación visual al modificar escenarios.
- Confirmaciones de operaciones administrativas.
- Formularios accesibles.
- Contraste suficiente.
- Navegación mediante teclado.
- Indicadores que no dependan exclusivamente del color.
- Animaciones moderadas.
- Formato monetario en soles peruanos.
- Interfaz completamente en español.

Diferencia claramente:

- Incidente pendiente.
- Incidente validado.
- Incidente rechazado.
- Incidente resuelto.
- Bloqueo operativo.
- Bloqueo hipotético.
- Modo de respaldo local.

Mantén la atribución requerida de OpenStreetMap y respeta las políticas del proveedor cartográfico.

Si las teselas del mapa no cargan, conserva la funcionalidad del motor y proporciona un estado de degradación comprensible.

## 22. Calidad técnica, seguridad y rendimiento

Aplica buenas prácticas:

- TypeScript estricto.
- Separación de responsabilidades.
- Funciones algorítmicas puras.
- Validación de datos.
- Manejo explícito de errores.
- Componentes reutilizables.
- Gestión de estado sencilla.
- Consultas eficientes a Supabase.
- Políticas RLS verificables.
- Restricciones de integridad.
- Evitar cálculos repetidos innecesarios.
- Evitar dependencias pesadas.
- No almacenar secretos en el frontend.
- No publicar credenciales.
- Configurar correctamente `.gitignore`.
- Evitar HTML no sanitizado.
- Utilizar HTTPS mediante el proveedor de despliegue.
- Optimizar el rendimiento del mapa.
- Evitar solicitudes externas innecesarias.
- Evitar consultas repetidas en cada renderizado.

Valida las operaciones sensibles en PostgreSQL, no únicamente en formularios.

No utilices `localStorage` como sustituto de PostgreSQL para reportes, perfiles, roles o estados administrativos.

No sacrifiques funcionalidades principales únicamente para mejorar una puntuación de Lighthouse.

## 23. Pruebas obligatorias

Prioriza pruebas representativas y verificables.

No construyas una suite excesivamente extensa que comprometa el tiempo de entrega.

### 23.1. Pruebas unitarias del motor

Implementa pruebas esenciales para verificar:

1. Dijkstra encuentra la ruta óptima por tiempo.
2. Dijkstra encuentra la ruta óptima por costo.
3. Una conexión bloqueada no aparece en la ruta.
4. La congestión modifica correctamente el peso temporal.
5. Se selecciona una alternativa cuando corresponde.
6. Se detecta un destino inaccesible.
7. BFS o DFS identifica nodos alcanzables.
8. Se calculan correctamente las componentes conexas.
9. Tarjan identifica puentes.
10. Tarjan identifica puntos de articulación.
11. Una conexión perteneciente a un ciclo no se identifica incorrectamente como puente.
12. Se calcula correctamente la conectividad global.
13. Reiniciar el escenario recupera la red operativa.
14. Las simulaciones no modifican la red base.
15. Los reportes pendientes no modifican la red operativa.
16. Los incidentes validados modifican la red según su impacto.
17. Resolver un incidente elimina su impacto.
18. Resolver un incidente no elimina el impacto de otros incidentes activos sobre la misma conexión.

Añade pruebas para conexiones paralelas y cambios de modalidad si estas características están implementadas.

Agrupa casos relacionados cuando resulte conveniente.

### 23.2. Pruebas de seguridad y persistencia

Verifica mediante solicitudes reales y cuentas con diferentes niveles de acceso:

- Un visitante puede consultar datos públicos.
- Un visitante no puede crear reportes.
- Un usuario registrado puede crear reportes propios.
- Un usuario no puede consultar reportes privados de otro usuario.
- Un usuario no puede crear reportes en estado validado.
- Un usuario no puede modificar campos administrativos.
- Un usuario no puede asignarse el rol de administrador.
- Un usuario no puede modificar nodos o conexiones.
- Un administrador puede validar, rechazar y resolver reportes.
- Los datos persisten después de recargar la aplicación.
- La información pública de incidentes no expone datos privados.

Realiza las pruebas de autorización utilizando credenciales correspondientes a cada rol, no únicamente conexiones privilegiadas que omiten RLS.

Si alguna comprobación no puede ejecutarse, regístrala como pendiente.

### 23.3. Pruebas funcionales con Playwright

Agrupa las pruebas funcionales en 4–6 flujos representativos.

**Flujo 1 — Movilidad pública**

- Abrir la aplicación sin autenticación.
- Seleccionar origen y destino.
- Calcular rutas.
- Comparar criterios.
- Visualizar un recorrido multimodal.

**Flujo 2 — Resiliencia territorial**

- Activar un escenario.
- Bloquear una conexión.
- Comprobar el recálculo.
- Verificar indicadores.
- Detectar localidades desconectadas.
- Restablecer el escenario.

**Flujo 3 — Autenticación y reportes**

- Registrar o utilizar una cuenta de prueba.
- Iniciar sesión.
- Crear un reporte.
- Consultar el reporte pendiente.
- Recargar la aplicación.
- Verificar persistencia de sesión y datos.

**Flujo 4 — Moderación e impacto operativo**

- Iniciar sesión como administrador.
- Consultar un reporte pendiente.
- Validarlo.
- Verificar que el incidente aparece públicamente.
- Comprobar que modifica la red operativa.
- Resolver el incidente.
- Verificar la recuperación de la conexión cuando corresponda.

**Flujo 5 — Autorización y separación de estados**

- Comprobar restricciones de acceso.
- Verificar que un usuario ordinario no puede moderar reportes.
- Verificar que una simulación no modifica la red pública.
- Verificar que los reportes pendientes no afectan las rutas.

**Flujo 6 — Producción y responsive**

- Abrir la URL publicada.
- Comprobar navegación principal.
- Verificar comportamiento en escritorio y móvil.
- Comprobar ausencia de errores críticos.

Adapta la automatización a las capacidades reales del entorno.

No desactives seguridad de producción únicamente para facilitar pruebas.

### 23.4. Verificaciones técnicas

Ejecuta:

- Compilación de producción.
- Comprobación de tipos.
- Lint, si está configurado.
- Pruebas unitarias.
- Pruebas funcionales esenciales.

Utiliza Chrome DevTools para detectar:

- Errores de consola.
- Solicitudes fallidas.
- Problemas de renderizado.
- Desbordamientos.
- Problemas de rendimiento.

Ejecuta Lighthouse sobre la aplicación publicada si el tiempo lo permite.

Registra únicamente resultados obtenidos mediante ejecuciones reales.

## 24. GitHub y control de versiones

Inicializa Git y crea el repositorio GitHub `puno-nexus` desde el comienzo.

Trabaja directamente dentro de `CONCURSO_VibeCoding`.

Realiza commits incrementales y auténticos después de avances significativos.

Ejemplos orientativos:

- `chore: initialize Puno Nexus project`
- `feat: configure Supabase and database migrations`
- `feat: implement authentication and access control`
- `feat: add regional transport dataset`
- `feat: implement weighted graph and routing engine`
- `test: validate routing and connectivity algorithms`
- `feat: build interactive mobility interface`
- `feat: implement road disruption simulation`
- `feat: add territorial resilience analytics`
- `feat: implement citizen incident reporting`
- `feat: add administrative incident moderation`
- `feat: integrate validated incidents into routing`
- `fix: improve security and responsive behavior`
- `docs: document architecture and AI-assisted development`

Adapta los mensajes a los cambios realmente realizados.

No generes commits vacíos, artificiales o retrospectivos.

Realiza push regularmente.

Verifica que los commits se encuentren dentro del horario oficial.

No modifiques fechas ni manipules el historial.

Antes de publicar, verifica que no existan credenciales, archivos sensibles ni información privada en los cambios.

## 25. Registro obligatorio de inteligencia artificial

Crea desde el inicio:

`AI_USAGE.md`

Debe contener:

- Nombre del proyecto.
- Contexto del concurso.
- Inteligencias artificiales realmente utilizadas.
- Skills realmente utilizadas.
- MCP y herramientas realmente utilizadas.
- Propósito de cada herramienta.
- Historial cronológico de prompts.
- Decisiones técnicas relevantes.
- Problemas detectados.
- Correcciones realizadas.
- Validaciones ejecutadas.
- Limitaciones conocidas.

Guarda este prompt maestro íntegramente en:

`PROMPT_MAESTRO.md`

Inclúyelo en el historial de prompts mediante una referencia explícita desde `AI_USAGE.md`.

Registra los prompts posteriores que realmente reciba Claude Code, conservando su contenido original.

No inventes conversaciones, prompts ni herramientas utilizadas.

Si no tienes acceso a las conversaciones previas mantenidas con ChatGPT, indícalo y deja una sección para que el participante incorpore los prompts reales de ideación y planificación.

Actualiza el archivo durante el desarrollo.

No registres contraseñas, claves secretas ni credenciales sensibles.

Si algún prompt contiene accidentalmente información sensible, redacta únicamente dicha información e indica que fue omitida por seguridad.

## 26. Despliegue

Utiliza Vercel como proveedor principal.

Realiza un primer despliegue temprano cuando exista una versión mínima funcional.

No esperes a finalizar todos los módulos.

Configura correctamente:

- Variables de entorno públicas de Supabase.
- Compilación de Vite.
- Navegación SPA, si corresponde.
- URL de producción.
- Redirecciones de autenticación.
- Acceso al proyecto Supabase autorizado.

Verifica:

- Compilación de producción.
- Accesibilidad pública.
- Carga del mapa.
- Funcionamiento de rutas.
- Autenticación.
- Persistencia de reportes.
- Moderación administrativa.
- Actualización de incidentes.
- Funcionamiento del simulador.
- Ausencia de errores críticos.
- Comportamiento responsive.

Si Vercel presenta un bloqueo que no pueda resolverse rápidamente, utiliza Netlify.

No introduzcas servicios de pago.

Después de las correcciones finales:

- Actualiza el despliegue.
- Verifica la URL pública.
- Comprueba que la versión publicada corresponde al código final del repositorio.
- Confirma que las migraciones necesarias están aplicadas.

No declares el proyecto publicado hasta comprobar realmente que la URL funciona.

## 27. Documentación y sustentación

Crea documentación concisa, profesional y fundamentada en la implementación real.

### `README.md`

Incluye:

- Nombre e identidad del proyecto.
- Descripción del problema regional.
- Propuesta de valor.
- Funcionalidades.
- URL pública.
- Tecnologías utilizadas.
- Arquitectura resumida.
- Niveles de acceso.
- Instalación y ejecución local.
- Configuración de Supabase.
- Variables de entorno necesarias.
- Aplicación de migraciones.
- Comandos de pruebas.
- Fundamento algorítmico.
- Fuentes y limitaciones del dataset.
- Capturas reales si están disponibles.
- Limitaciones conocidas.
- Enlace a `AI_USAGE.md`.
- Enlace a `PROMPT_MAESTRO.md`.

### `docs/ARCHITECTURE.md`

Documenta:

- Arquitectura general.
- Modelo relacional.
- Modelo del grafo.
- Flujo de datos.
- Capas de estado de la red.
- Gestión de escenarios.
- Autenticación y autorización.
- Políticas RLS.
- Flujo de moderación.
- Algoritmos implementados.
- Complejidades temporales y espaciales correspondientes a las implementaciones reales.
- Decisiones técnicas.
- Limitaciones.

### `docs/DATASET.md`

Documenta:

- Procedencia de los datos.
- Cantidad real de nodos.
- Cantidad real de conexiones.
- Métodos de estimación.
- Modalidades representadas.
- Geometrías verificadas o esquemáticas.
- Simplificaciones.
- Limitaciones geográficas y operativas.

### `docs/DEMO.md`

Prepara un guion de sustentación de aproximadamente 3–5 minutos, adaptable al tiempo otorgado por el jurado.

Incluye:

1. Problema regional.
2. Propuesta de valor.
3. Diferenciación frente a aplicaciones convencionales.
4. Demostración de movilidad.
5. Simulación de interrupciones.
6. Análisis de conectividad.
7. Participación ciudadana.
8. Validación administrativa.
9. Actualización de la red operativa.
10. Fundamento algorítmico.
11. Seguridad y persistencia.
12. Uso efectivo de inteligencia artificial.
13. Limitaciones y posibilidades de evolución.

Incluye posibles preguntas técnicas del jurado y respuestas fundamentadas en el código realmente implementado.

Documenta cómo preparar de manera segura las cuentas de demostración, sin publicar sus contraseñas.

No redactes documentación excesiva que consuma tiempo necesario para finalizar el producto.

## 28. Plan de ejecución autónoma

Antes de comenzar:

- Verifica la hora local.
- Calcula el tiempo disponible hasta las 16:00.
- Inspecciona el directorio actual.
- Verifica las herramientas esenciales.
- Aplica Frontend Design Skill.
- Define una planificación breve.
- Comienza inmediatamente la implementación.

Si comienzas aproximadamente a las 14:18, dispones de 102 minutos.

Utiliza como referencia la siguiente distribución:

| Fase | Horario orientativo | Duración |
|---|---|---:|
| 1. Inicialización, diseño y GitHub | 14:18–14:23 | 5 min |
| 2. Supabase, esquema, RLS y autenticación | 14:23–14:40 | 17 min |
| 3. Dataset y motor algorítmico | 14:40–14:55 | 15 min |
| 4. Mapa, movilidad y primer despliegue | 14:55–15:10 | 15 min |
| 5. Resiliencia e inteligencia territorial | 15:10–15:23 | 13 min |
| 6. Reportes, administración e integración | 15:23–15:35 | 12 min |
| 7. Pruebas y correcciones prioritarias | 15:35–15:45 | 10 min |
| 8. Verificación, documentación y entrega | 15:45–16:00 | 15 min |

Los tiempos son orientativos y deben ajustarse a la hora real y al progreso efectivo.

### Fase 1 — Inicialización

- Inicializar el proyecto en `CONCURSO_VibeCoding`.
- Definir identidad visual mediante Frontend Design Skill.
- Inicializar Git.
- Crear repositorio GitHub.
- Crear `AI_USAGE.md`.
- Guardar `PROMPT_MAESTRO.md`.
- Realizar primer commit y push.

### Fase 2 — Infraestructura empresarial

- Inspeccionar el proyecto Supabase autorizado.
- Crear migraciones.
- Implementar tablas y restricciones.
- Implementar políticas RLS.
- Configurar Supabase Auth.
- Implementar registro, inicio y cierre de sesión.
- Implementar perfiles y protección administrativa.
- Verificar operaciones esenciales.
- Realizar commits.

### Fase 3 — Dataset y motor

- Construir dataset de 20–25 nodos y 30–40 conexiones.
- Persistir dataset en PostgreSQL.
- Generar respaldo local.
- Implementar Dijkstra.
- Implementar BFS o DFS.
- Implementar Tarjan.
- Implementar pesos dinámicos.
- Implementar capas de estado.
- Crear pruebas unitarias esenciales.
- Realizar commits.

### Fase 4 — Mapa, movilidad y publicación temprana

- Implementar interfaz principal.
- Integrar Leaflet.
- Implementar planificación multimodal.
- Implementar comparación de rutas.
- Integrar autenticación con la navegación.
- Realizar primer despliegue.
- Verificar funcionamiento público.
- Realizar commits.

### Fase 5 — Resiliencia e inteligencia territorial

- Implementar bloqueo hipotético.
- Implementar congestión.
- Implementar recálculo automático.
- Implementar indicadores comparativos.
- Implementar criticidad estructural.
- Implementar escenarios predefinidos.
- Realizar commits.

### Fase 6 — Flujo empresarial completo

- Implementar creación de reportes.
- Implementar consulta de reportes propios.
- Implementar panel administrativo.
- Implementar validación, rechazo y resolución.
- Integrar incidentes activos con el motor.
- Implementar actualización de rutas.
- Incorporar Realtime si resulta viable.
- Realizar commits.

### Fase 7 — Pruebas y correcciones

- Ejecutar pruebas unitarias.
- Verificar RLS y permisos.
- Ejecutar los flujos funcionales representativos.
- Corregir errores críticos.
- Verificar escritorio y móvil.
- Inspeccionar errores de consola.
- Realizar commits.

### Fase 8 — Verificación y entrega

Desde las 15:45, prioriza exclusivamente:

- Corrección de bloqueos críticos.
- Compilación final.
- Despliegue final.
- Verificación de URL pública.
- Verificación del flujo empresarial.
- Verificación de la demostración algorítmica.
- README.
- AI_USAGE.md.
- Documentación técnica.
- Guion de sustentación.
- Último commit y push.
- Confirmación de entregables.

No incorpores nuevas funcionalidades secundarias durante los últimos 15 minutos.

Finaliza las operaciones de escritura, commits y despliegue antes de las 16:00.

No realices commits fuera del horario permitido.

## 29. Priorización ante restricciones de tiempo

### Prioridad P0 — Obligatoria

Conserva:

- Repositorio GitHub.
- Commits auténticos.
- Aplicación publicada.
- Supabase Auth.
- Supabase PostgreSQL.
- RLS.
- Registro e inicio de sesión.
- Cierre y persistencia de sesión.
- Perfil básico.
- Tres niveles de acceso.
- Dataset regional.
- Mapa interactivo.
- Motor de grafos.
- Dijkstra por tiempo y costo.
- BFS o DFS.
- Tarjan.
- Planificación multimodal.
- Simulación de bloqueos.
- Simulación básica de congestión.
- Recálculo automático.
- Comparación antes y después.
- Detección de localidades desconectadas.
- Inteligencia territorial.
- Reportes ciudadanos persistentes.
- Consulta de reportes propios.
- Panel administrativo.
- Validación, rechazo y resolución.
- Integración de incidentes validados en la red operativa.
- Separación entre incidentes y simulaciones.
- Pruebas esenciales.
- README.
- AI_USAGE.md.
- PROMPT_MAESTRO.md.
- Documentación y sustentación.

### Prioridad P1 — Alta, condicionada al tiempo

- Supabase Realtime.
- Optimización de cambios de modalidad.
- Filtros administrativos adicionales.
- Auditoría Lighthouse.
- Mejoras visuales complementarias.
- Mayor cobertura de pruebas.
- Indicadores analíticos adicionales.

### Prioridad P2 — Prescindible

- Rutas favoritas.
- Perfiles avanzados.
- Fotografías de perfil.
- Gráficos secundarios.
- Animaciones complementarias.
- Exportación de informes.
- Clasificaciones avanzadas de criticidad.
- Persistencia de escenarios hipotéticos.
- Personalizaciones.
- Adjuntos multimedia.

Elimina primero las funcionalidades P2 y posteriormente las P1 si el tiempo resulta insuficiente.

No elimines autenticación, persistencia, RLS, participación ciudadana ni moderación administrativa para convertir el producto nuevamente en un simulador aislado.

Si alguna funcionalidad P0 no puede completarse, informa explícitamente su estado y limitaciones.

No implementes mecanismos ficticios para aparentar cumplimiento.

## 30. Criterios de aceptación

El producto se considera terminado cuando sea posible verificar que:

### Infraestructura

- Existe el repositorio GitHub `puno-nexus`.
- Los commits se realizaron dentro del horario oficial.
- La aplicación está publicada y accesible.
- Supabase PostgreSQL contiene las tablas necesarias.
- Las migraciones están versionadas.
- Las políticas RLS están habilitadas y verificadas.

### Autenticación y seguridad

- Un usuario puede registrarse.
- Un usuario puede iniciar sesión.
- La sesión persiste al recargar.
- Un usuario puede cerrar sesión.
- Existe un perfil básico.
- Los visitantes pueden consultar rutas y simular escenarios.
- Los usuarios registrados pueden crear y consultar sus reportes.
- Los administradores pueden moderar reportes.
- Un usuario ordinario no puede asignarse privilegios administrativos.
- No existen credenciales sensibles en el repositorio.

### Movilidad y algoritmos

- El mapa muestra la red regional.
- Se pueden seleccionar origen y destino.
- Dijkstra calcula rutas reales.
- Se comparan rutas por tiempo y costo.
- Existe al menos un viaje multimodal.
- Se puede simular el bloqueo de una conexión.
- Se puede modificar la congestión.
- La ruta se recalcula automáticamente.
- Los indicadores cambian según el escenario.
- Se identifican localidades desconectadas.
- Se detectan puentes y puntos de articulación.
- Se puede reiniciar el escenario.
- Los escenarios predefinidos funcionan.

### Participación ciudadana

- Los reportes se almacenan en PostgreSQL.
- Los reportes nuevos comienzan pendientes.
- Los reportes pendientes no modifican rutas públicas.
- Un administrador puede validar un reporte.
- Un administrador puede rechazar un reporte.
- Un administrador puede resolver un incidente.
- Los incidentes validados modifican la red según su impacto.
- La resolución elimina el impacto correspondiente.
- Las simulaciones hipotéticas no modifican la red pública.
- Los cambios operativos pueden consultarse desde otros clientes mediante el mecanismo de sincronización implementado.

### Calidad y entrega

- La interfaz es profesional.
- La aplicación es responsive.
- Las pruebas esenciales fueron ejecutadas.
- Las limitaciones del dataset están documentadas.
- Existe historial real de prompts.
- Existe documentación técnica.
- Existe un guion de sustentación.
- No existen errores críticos que impidan la demostración.

Si algún criterio no se cumple, repórtalo explícitamente.

No declares éxito sin verificarlo.

## 31. Demostración principal ante el jurado

Prepara una experiencia que permita demostrar el valor del producto rápidamente.

### Demostración 1 — Movilidad inteligente

1. Abrir la plataforma publicada sin autenticación.
2. Seleccionar origen y destino.
3. Calcular una ruta óptima.
4. Mostrar tiempo, costo, distancia y modalidades.
5. Comparar criterios de optimización.
6. Mostrar un viaje multimodal hacia una isla del Titicaca.

### Demostración 2 — Resiliencia territorial

1. Activar un escenario hipotético.
2. Bloquear una conexión vial.
3. Observar el recálculo automático.
4. Comparar la ruta original y la alternativa.
5. Mostrar el impacto económico y temporal.
6. Identificar localidades afectadas.
7. Mostrar conexiones críticas.
8. Activar un escenario de aislamiento territorial.
9. Restablecer el escenario.

### Demostración 3 — Flujo empresarial y participación ciudadana

1. Iniciar sesión como usuario registrado.
2. Crear un reporte sobre una conexión relevante.
3. Mostrar el reporte pendiente.
4. Verificar que todavía no modifica la ruta pública.
5. Acceder al panel administrativo con una cuenta autorizada.
6. Validar el reporte y establecer su impacto operativo.
7. Consultar la red pública actualizada.
8. Mostrar el recálculo de rutas.
9. Resolver el incidente.
10. Verificar la recuperación de la conexión cuando corresponda.

Utiliza cuentas de demostración controladas y datos claramente identificados como demostrativos.

Prepara las sesiones necesarias antes de la sustentación para evitar perder tiempo iniciando y cerrando sesión repetidamente.

La demostración debe permitir al jurado comprender la innovación sin leer toda la documentación.

La idea central de la sustentación es:

«Las aplicaciones convencionales nos indican cómo llegar a un destino. Puno Nexus también nos permite comprender qué sucede con una región cuando sus conexiones de transporte fallan y convertir los reportes ciudadanos validados en información operativa para la planificación de la movilidad».

## 32. Informe final de ejecución

Cuando finalices, entrega un resumen preciso que contenga:

- URL del repositorio GitHub.
- URL pública de la aplicación.
- Estado real del despliegue.
- Estado de Supabase.
- Migraciones aplicadas.
- Tablas implementadas.
- Estado de autenticación.
- Estado de políticas RLS.
- Funcionalidades implementadas.
- Funcionalidades pendientes.
- Algoritmos implementados.
- Cantidad real de nodos.
- Cantidad real de conexiones.
- Estado del sistema de reportes.
- Estado del panel administrativo.
- Mecanismo de sincronización implementado.
- Resultados reales de pruebas unitarias.
- Resultados reales de pruebas funcionales.
- Resultados reales de verificaciones de seguridad.
- Resultados de Lighthouse, si se ejecutó.
- Cantidad de commits.
- Skills y MCP realmente utilizados.
- Archivos de documentación generados.
- Limitaciones conocidas.
- Instrucciones para ejecutar localmente.
- Pasos exactos para realizar la demostración.
- Acciones manuales pendientes por parte del participante.

No incluyas contraseñas, tokens ni secretos en el informe.

No inventes resultados ni ocultes errores.

## 33. Instrucción final

Comienza inmediatamente.

Trabaja directamente dentro de `CONCURSO_VibeCoding`.

Verifica la hora real, inspecciona el entorno, aplica Frontend Design Skill, inicializa el repositorio `puno-nexus` y ejecuta el desarrollo.

Utiliza Supabase para implementar una plataforma empresarial con autenticación, persistencia, seguridad, participación ciudadana y moderación administrativa.

Conserva el motor algorítmico propio como núcleo de innovación.

Prioriza un flujo completo y funcional sobre una cantidad excesiva de características.

Administra eficientemente el tiempo, los tokens y los créditos disponibles.

No te detengas después de generar un plan.

Implementa, prueba, corrige, despliega y documenta.

Toma decisiones autónomas orientadas a maximizar la puntuación del concurso sin comprometer la seguridad, la integridad técnica ni las reglas oficiales.

**Construye PUNO NEXUS: una plataforma profesional de movilidad, resiliencia territorial y participación ciudadana para la región Puno.**