# Casos de uso e historias de usuario — CODEFIXER

**Alcance documental:** propuesta de trazabilidad derivada del diagrama de clases v2.0 y el prototipo anterior. No sustituye los diagramas de casos de uso/historias originales, que no se adjuntaron.

| Caso de uso propuesto | Actor | Historia de usuario propuesta | Pantalla / componente | Relación con clases UML |
|---|---|---|---|---|
| CU-01 Registrarse | Visitante | Como visitante quiero registrar mis datos para explorar la plataforma | Registro / Auth.jsx | Usuario no definido en UML aportado: pendiente en backend |
| CU-02 Iniciar sesión | Visitante | Como usuario quiero acceder a mi panel | Login / Auth.jsx | Autenticación no definida en UML aportado |
| CU-03 Ver panel | Usuario | Como usuario quiero ver mi actividad de análisis | Dashboard.jsx | Reporte, Issue |
| CU-04 Cargar código | Usuario | Como usuario quiero elegir un archivo o pegar código | Editor.jsx | GestorProyecto, ArchivoFuente, Proyecto |
| CU-05 Analizar código | Usuario | Como usuario quiero identificar problemas comunes | Editor.jsx y analyzer.js | AnalizadorEstatico, ReglaAnalisis, Issue |
| CU-06 Consultar sugerencias | Usuario | Como usuario quiero ver recomendaciones por línea | Results.jsx | Issue, MotorCorreccion (futuro) |
| CU-07 Exportar informe | Usuario | Como usuario quiero descargar un reporte JSON | Results.jsx | GeneradorInformes, Reporte |
| CU-08 Consultar historial | Usuario | Como usuario quiero consultar análisis anteriores | History.jsx | Reporte y EventoSistema (futuro) |
| CU-09 Cerrar sesión demo | Usuario | Como usuario quiero volver a bienvenida | Profile.jsx | Autenticación real pendiente |

## Secuencia de navegación
Bienvenida → Registro o Login → Panel → Analizar → Resultados → Historial → Perfil.

## Alcance y limitaciones
* Incluido: componentes funcionales React, validación frontend, lectura local .js/.py, reglas educativas, informe JSON, historial local.
* Pendiente: backend, login real, motor general, aplicar y revertir correcciones, respaldos, reportes PDF, subida de proyectos completos.
* El UML v2.0 describe una arquitectura objetivo; el módulo React es una demostración de interfaz, NO implementa esas clases como servicios de producción.
