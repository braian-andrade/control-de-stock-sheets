function enviarAlertaStock() {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Para reponer");
  const ultimaFila = hoja.getLastRow();

  // Si solo están los títulos, no hace nada
  if (ultimaFila < 2) return;

  const datos = hoja.getRange(2, 1, ultimaFila - 1, 6).getValues();

  // Si no hay nada para reponer, corta acá y no manda mail
  if (datos[0][0] === "Todo OK, no hay nada para reponer") return;

  const lineas = [];

  datos.forEach(function(fila) {
    if (!fila[0]) return; // Ignora filas vacías por si acaso
    const codigo = fila[0];
    const producto = fila[1];
    const actual = fila[3];
    const minimo = fila[4];
    const estado = fila[5];

    lineas.push(`- [${estado}] ${codigo} | ${producto} (Actual: ${actual} / Mínimo: ${minimo})`);
  });

  if (lineas.length === 0) return;

  const destinatario = Session.getEffectiveUser().getEmail();
  const asunto = `Alerta de stock: ${lineas.length} producto(s) para reponer`;
  const cuerpo = "Estos productos necesitan reposición:\n\n" + lineas.join("\n") +
                 "\n\nRevisá la pestaña 'Para reponer' en tu planilla.";

  MailApp.sendEmail(destinatario, asunto, cuerpo);
}
