// Motor demostrativo: busca patrones simples SIN ejecutar el código pegado.
// No es una herramienta de análisis estático profesional ni usa IA.
export function analyzeCode(code, language) {
  const findings = [];
  const add = (line, type, severity, message, suggestion) => {
    findings.push({ id: findings.length + 1, line, type, severity, message, suggestion });
  };
  const lines = code.split('\n');
  lines.forEach((text, index) => {
    const line = index + 1;
    if (language === 'javascript') {
      if (/\bvar\s+[A-Za-z_$]/.test(text)) add(line, 'Estilo', 'media', 'Se utiliza var.', 'Utiliza let para variables que cambian o const para valores fijos.');
      if (/\bconsole\.log\s*\(/.test(text)) add(line, 'Revisión', 'baja', 'Se encontró console.log.', 'Evalúa si este mensaje de depuración debe permanecer.');
      if (/\beval\s*\(/.test(text)) add(line, 'Seguridad', 'alta', 'El uso de eval puede ser peligroso.', 'Evita eval; procesa los datos con funciones específicas.');
      if (/==(?!=)/.test(text) && !/===/.test(text)) add(line, 'Estilo', 'media', 'Comparación no estricta (==).', 'Cuando corresponda, usa === para comparar valor y tipo.');
    } else {
      if (/\bprint\s*\(/.test(text)) add(line, 'Revisión', 'baja', 'Se encontró print().', 'Comprueba si el mensaje es necesario o usa logging.');
      if (/\beval\s*\(/.test(text)) add(line, 'Seguridad', 'alta', 'Se encontró eval().', 'Evita ejecutar expresiones provenientes de texto externo.');
      if (/^\s*except\s*:/.test(text)) add(line, 'Calidad', 'media', 'Captura de excepción demasiado general.', 'Captura excepciones concretas, por ejemplo ValueError.');
    }
  });
  if (language === 'javascript') {
    // Ejemplo escolar: conteo de llaves; no valida sintaxis completa ni ignora strings.
    const opens = (code.match(/\{/g) || []).length;
    const closes = (code.match(/\}/g) || []).length;
    if (opens !== closes) add(0, 'Sintaxis probable', 'alta', 'Las llaves { } no están equilibradas.', 'Verifica las llaves de apertura y cierre.');
  }
  return findings;
}
export const EXAMPLES = {
  javascript: "function saludar(nombre) {\n  var mensaje = 'Hola ' + nombre;\n  console.log(mensaje)\n}",
  python: "def saludar(nombre):\n    print('Hola', nombre)"
};
