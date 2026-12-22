# Control de stock en Google Sheets con alertas automáticas

Planilla de control de inventario para un comercio chico (ejemplo simulado con una ferretería de 10 productos ficticios). Detecta automáticamente qué mercadería está baja o sin stock, genera una lista de reposición en tiempo real, resume todo en un gráfico y envía una alerta diaria por correo usando **Google Apps Script**.

🔗 **[Abrir planilla de demostración (solo lectura)](https://docs.google.com/spreadsheets/d/1MvLSSLf4vU95ZvsAxTCEjU2lGHIPNN-iNrEdBpLMQP0/edit?usp=sharing)**

---

## Qué resuelve

* Evita quedarse sin mercadería revisando filas una por una.
* Separa automáticamente qué productos hay que comprar o reponer hoy.
* Resume el estado general del inventario en un vistazo para encargados o dueños.
* Avisa por mail sin tener que abrir la planilla todos los días.

## Cómo está armado

* **`Stock`:** base de productos con código, nombre, categoría, stock actual, stock mínimo y columna `Estado` automatizada (`SI`) con colores automáticos mediante formato condicional (`OK`, `Reponer` y `Sin stock`).
* **`Para reponer`:** pestaña dinámica creada con `FILTER` y `SI.ERROR` que trae únicamente los productos que igualan o bajan del mínimo. Si no falta nada, muestra un aviso en lugar de un error.
* **`Resumen`:** tabla de contadores automáticos (`CONTAR.SI` y `SUMA`) acompañada de un gráfico de anillo con la proporción de cada estado.
* **`alerta-stock.js` (Apps Script):** script en JavaScript vinculado a la planilla con un activador programado por tiempo (de 8:00 a 9:00) que envía por correo el detalle de productos a reponer. Si no hay faltantes, no envía mail.

## Capturas

### 1. Base de productos y alertas visuales (`Stock`)
![Pestaña Stock](01-stock.png)

### 2. Lista automática de reposición (`Para reponer`)
![Pestaña Para reponer](02-para-reponer.png)

### 3. Tablero de resumen y gráfico (`Resumen`)
![Pestaña Resumen](03-resumen.png)

### 4. Correo automático de alerta
![Alerta automática por correo](04-alerta-mail.png)

## Automatización y adaptación a un negocio real

El código completo está disponible en **[alerta-stock.js](alerta-stock.js)**.

En esta demo, el script usa `Session.getEffectiveUser().getEmail()` para enviarse el correo al dueño de la planilla y no exponer direcciones personales en el repositorio. Para usarlo en un comercio real, solo se reemplaza esa línea por el correo del encargado o de compras (por ejemplo: `"compras@negocio.com"`).

## Herramientas utilizadas

* Google Sheets (fórmulas `SI`, `FILTER`, `SI.ERROR`, `CONTAR.SI`, `SUMA`, formato condicional y gráficos)
* Google Apps Script (JavaScript y activadores basados en el tiempo)

---
*Todos los productos y cantidades mostrados en este proyecto son datos ficticios creados únicamente con fines de demostración.*
