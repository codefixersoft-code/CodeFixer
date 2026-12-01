# GUÍA PASO A PASO — CODEFIXER CON REACT

## 1. Objetivo
Migrar la evidencia GA6-AA4-EV03 (HTML/CSS/JS) a una aplicación React con componentes, JSX, estado, eventos y navegación.

## 2. Requisitos
* Node.js compatible con Vite (recomendado Node 22.12+ o 20.19+).
* npm, Git, Visual Studio Code o editor similar, navegador actualizado.
* Conexión a Internet solo para instalar dependencias por primera vez.

## 3. Crear la base con Vite (si se hace desde cero)
```bash
npm create vite@latest codefixer-react -- --template react
cd codefixer-react
npm install
npm run dev
```
La plantilla de Vite se genera con `src/main.jsx`, `src/App.jsx` y `index.html`. En el paquete entregado ya se encuentran estos archivos con el diseño de CODEFIXER.

## 4. Abrir el paquete ya preparado
1. Extrae `GA7_CODEFIXER_REACT.zip`.
2. Abre la carpeta `GA7_CODEFIXER_REACT` en VS Code (Archivo → Abrir carpeta).
3. Abre la terminal integrada (Terminal → Nuevo terminal).
4. Ejecuta:
```bash
npm install
npm run dev
```
5. Abre la dirección local que aparezca (habitualmente http://127.0.0.1:5173/).
6. Usa `Ctrl+C` en la terminal cuando quieras detener el servidor.

## 5. Comprender el código por archivos
* `index.html`: contiene `<div id="root"></div>`, donde React dibuja la aplicación.
* `src/main.jsx`: importa `App`, los estilos y utiliza `createRoot`.
* `src/App.jsx`: controla la pantalla activa y los datos con `useState`; reparte propiedades a las páginas.
* `src/components/Layout.jsx`: menú superior e inferior compartido.
* `src/components/StatCard.jsx`: tarjeta reutilizable con propiedades `icon`, `value` y `label`.
* `src/pages/Welcome.jsx`: pantalla de bienvenida.
* `src/pages/Auth.jsx`: formularios de registro e inicio (demostración local).
* `src/pages/Dashboard.jsx`: indicadores e historial reciente.
* `src/pages/Editor.jsx`: formulario con selector, `textarea` y carga local del archivo.
* `src/pages/Results.jsx`: visualización de incidencias y descarga JSON.
* `src/pages/History.jsx`: lista de análisis guardados en `localStorage`.
* `src/pages/Profile.jsx`: perfil y opción para salir del modo demo.
* `src/utils/analyzer.js`: reglas didácticas de búsqueda de patrones en texto; NO ejecuta código.
* `src/utils/storage.js`: conserva perfil demo e historial local.
* `src/styles.css`: diseño responsivo oscuro con botones verdes.

## 6. Crear un componente sencillo
`StatCard.jsx` recibe propiedades (`props`):
```jsx
export default function StatCard({value, label}) {
  return <article><strong>{value}</strong><small>{label}</small></article>;
}
```
Se utiliza así: `<StatCard value={3} label="Análisis" />`.

## 7. Aprender estado y eventos de React
En `Auth.jsx`, `const [email, setEmail] = useState('')` guarda el correo que escribe el usuario. `value={email}` muestra el valor actual y `onChange={(e) => setEmail(e.target.value)}` actualiza el estado. El evento `onSubmit` valida el formulario y `preventDefault()` evita recargar la página.

## 8. Probar los casos de uso
1. Bienvenida: presiona «Comenzar gratis».
2. Registro: escribe nombre, correo y una contraseña ficticia de seis o más caracteres; confirma la contraseña.
3. Panel: entra y verifica los contadores inicialmente vacíos.
4. Analizar: deja el ejemplo JavaScript y presiona «Analizar código»; deben aparecer sugerencias para `var` y `console.log`.
5. Resultados: descarga `codefixer-reporte.json`.
6. Historial: abre el análisis guardado.
7. Perfil: verifica el nombre y cierra sesión.
8. Validaciones: prueba el formulario con campos vacíos y contraseñas distintas; intenta cargar archivo no permitido o de más de 100 KB.

## 9. Compilar para producción
```bash
npm run build
npm run preview
```
El directorio `dist/` contiene la versión optimizada. No hace falta adjuntarlo si la guía solicita código fuente.

## 10. Versionamiento (obligatorio para la evidencia)
Desde el directorio principal:
```bash
git init
git status
git add .
git commit -m "feat: frontend CodeFixer con React"
git branch -M main
```
Crea el repositorio en GitHub; luego configura la URL REAL:
```bash
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```
Copia ese enlace en `docs/ENLACE_REPOSITORIO.txt` y adjunta la evidencia del repositorio. El ZIP no contiene un repositorio remoto creado automáticamente.

## 11. Qué entregar
* GA7-AA4-EV01: informe académico PDF sobre React/JSX, clases, eventos y mapa conceptual.
* GA7-AA4-EV03: ZIP de esta carpeta con código React, guía, trazabilidad y `ENLACE_REPOSITORIO.txt` diligenciado.
* Adjunta capturas reales tomadas en tu equipo si el instructor solicita evidencias de ejecución.

## 12. Diferencia entre ejemplo y sistema real
El formulario NO autentica usuarios ni guarda contraseñas. El análisis solo revisa coincidencias simples en texto y no ejecuta código. La implementación completa de clases como `MotorCorreccion` requiere backend, pruebas y controles de seguridad adicionales.
