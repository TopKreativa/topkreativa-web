// Contenido de la Academia Top Kreativa. Las respuestas correctas de las pruebas viven solo en el servidor.
window.CURSOS = [
 {
  "id": "finanzas",
  "titulo": "Finanzas para tu pyme",
  "icono": "finanzas",
  "color": "#0E9F6E",
  "resumen": "Caja, margen, cobranza, IVA y deudas: lo básico para que tu negocio no se quede sin plata.",
  "lecciones": [
   {
    "t": "Separa tu plata de la del negocio",
    "min": 4,
    "html": "<p>Si el negocio y tú comparten la misma cuenta, nunca vas a saber si el negocio gana o pierde. Pagas el supermercado con la plata de las ventas, pagas un proveedor con tu tarjeta personal, y a fin de mes los números no cuadran con nada.</p>\n    <h3>Cómo hacerlo</h3>\n    <ul class=\"list\">\n      <li><strong>Una cuenta solo para el negocio.</strong> Si tienes empresa, a nombre de la empresa. Si trabajas como persona natural, una cuenta que uses únicamente para el negocio.</li>\n      <li><strong>Págate un sueldo fijo.</strong> Un monto que el negocio pueda sostener, el mismo día cada mes. Es mejor un sueldo modesto y seguro que retiros grandes e irregulares.</li>\n      <li><strong>Cada retiro extra queda anotado.</strong> Si sacas plata fuera del sueldo, se anota con fecha, monto y motivo.</li>\n    </ul>\n    <div class=\"box\"><div class=\"lbl\">Ejemplo</div>\n      <p>Carolina tiene una peluquería que vende $3.500.000 al mes. Saca plata cuando la necesita y siente que \"el negocio da para vivir\". Cuando separa las cuentas descubre que sus retiros sumaban $1.400.000 al mes y que el negocio, después de pagar todo, dejaba solo $900.000. Estaba usando la plata de los proveedores para vivir. Con un sueldo fijo de $850.000, el negocio vuelve a tener colchón.</p>\n    </div>",
    "tareas": [
     "Revisa cuánto sacaste del negocio los últimos 3 meses, en total.",
     "Define un sueldo fijo mensual que el negocio pueda pagar.",
     "Si no la tienes, pide una cuenta solo para el negocio."
    ]
   },
   {
    "t": "Tu flujo de caja en una planilla",
    "min": 5,
    "html": "<p>Las ventas no pagan cuentas: la <strong>caja</strong> paga cuentas. Puedes vender mucho y quedarte sin plata porque los clientes pagan tarde o porque se juntan pagos grandes en la misma semana. El flujo de caja te muestra eso <strong>antes</strong> de que pase.</p>\n    <h3>La planilla más simple que funciona</h3>\n    <p>Una fila por semana, para las próximas 13 semanas (3 meses), con cuatro columnas:</p>\n    <div class=\"scroll\"><table>\n      <tr><th>Semana</th><th>Parte con</th><th>Entra</th><th>Sale</th><th>Termina con</th></tr>\n      <tr><td>1 al 7 de enero</td><td>800.000</td><td>1.200.000</td><td>900.000</td><td>1.100.000</td></tr>\n      <tr><td>8 al 14 de enero</td><td>1.100.000</td><td>950.000</td><td>1.700.000</td><td>350.000</td></tr>\n      <tr><td>15 al 21 de enero</td><td>350.000</td><td>1.000.000</td><td>1.550.000</td><td class=\"neg\">−200.000</td></tr>\n    </table></div>\n    <p>En la tercera semana la caja queda negativa: se juntan el arriendo, el IVA y los sueldos. Al verlo con dos semanas de anticipación puedes adelantar cobros, mover un pago a proveedor o conversar con el banco con tiempo, no de urgencia.</p>\n    <h3>Qué anotar</h3>\n    <ul class=\"list\">\n      <li><strong>Entra:</strong> lo que de verdad vas a cobrar esa semana, no lo que vas a facturar.</li>\n      <li><strong>Sale:</strong> arriendo, sueldos, imposiciones, IVA, proveedores, cuotas de créditos y tu sueldo.</li>\n      <li><strong>Actualízala cada semana,</strong> el mismo día. Toma 15 minutos.</li>\n    </ul>",
    "tareas": [
     "Arma la planilla con las próximas 13 semanas.",
     "Anota todos los pagos fijos que ya conoces (arriendo, sueldos, créditos).",
     "Marca en rojo la primera semana en que la caja quede baja o negativa."
    ]
   },
   {
    "t": "Margen real y punto de equilibrio",
    "min": 6,
    "html": "<p>Para saber si tu negocio gana plata necesitas dos números: cuánto te queda de cada venta y cuánto tienes que vender al mes para no perder.</p>\n    <h3>Margen de cada venta</h3>\n    <p><strong>Margen = precio de venta − costo variable.</strong> El costo variable es lo que gastas solo si vendes: materiales, insumos, comisiones, envío. Usa siempre precios <strong>sin IVA</strong>, porque el IVA no es tuyo.</p>\n    <h3>Punto de equilibrio</h3>\n    <p><strong>Punto de equilibrio = costos fijos del mes ÷ margen de cada venta.</strong> Los costos fijos son los que pagas vendas o no: arriendo, sueldos, luz, sistemas, tu propio sueldo.</p>\n    <div class=\"box\"><div class=\"lbl\">Ejemplo</div>\n      <p>Un servicio cuesta $10.000 sin IVA y su costo variable es $4.000. Margen: $6.000 por servicio. Si los costos fijos son $3.000.000 al mes, el punto de equilibrio es 3.000.000 ÷ 6.000 = <strong>500 servicios al mes</strong> (unos $5.000.000 en ventas sin IVA). Desde el servicio 501, el negocio recién empieza a ganar.</p>\n    </div>\n    <div class=\"box\"><div class=\"lbl\">Calcula el tuyo</div>\n      <div class=\"calc\">\n        <label>Costos fijos al mes ($)<input id=\"cf\" inputmode=\"numeric\" value=\"3.000.000\"></label>\n        <label>Precio promedio sin IVA ($)<input id=\"pv\" inputmode=\"numeric\" value=\"10.000\"></label>\n        <label>Costo variable por venta ($)<input id=\"cv\" inputmode=\"numeric\" value=\"4.000\"></label>\n      </div>\n      <div class=\"calc-out\" id=\"calc-out\"></div>\n    </div>",
    "tareas": [
     "Suma todos tus costos fijos del mes, incluido tu sueldo.",
     "Calcula el margen de tus 3 productos o servicios que más vendes.",
     "Pon tus números en la calculadora y compáralos con lo que vendes hoy."
    ]
   },
   {
    "t": "Cobra a tiempo",
    "min": 4,
    "html": "<p>Lo que no cobras a tiempo es un préstamo sin interés que le haces a tu cliente, y lo pagas tú con tu caja. Mientras más días pasan, más difícil es cobrar.</p>\n    <h3>Cinco reglas simples</h3>\n    <ul class=\"list\">\n      <li><strong>Plazo claro desde el inicio:</strong> al contado, contra entrega o a 30 días, pero por escrito.</li>\n      <li><strong>Cobra con link de pago:</strong> que pagar sea un clic. Mientras más fácil, más rápido pagan.</li>\n      <li><strong>Lista de quién te debe por antigüedad:</strong> 0 a 30 días, 31 a 60 y más de 60. La última columna es la urgente.</li>\n      <li><strong>Un día fijo de cobranza a la semana:</strong> cobrar \"cuando me acuerdo\" no funciona.</li>\n      <li><strong>Recordatorios automáticos:</strong> un mensaje antes del vencimiento, otro el día y otro después. Sin que tengas que acordarte.</li>\n    </ul>\n    <div class=\"box\"><div class=\"lbl\">Dato útil</div>\n      <p>Cuando los recordatorios y los links de pago salen solos desde tu sistema, la cobranza deja de depender de que alguien se acuerde. Es de lo primero que conviene automatizar.</p>\n    </div>",
    "tareas": [
     "Haz la lista de todos los que te deben, con monto y desde cuándo.",
     "Elige tu día fijo de cobranza de la semana.",
     "Cobra hoy a los tres clientes que más te deben."
    ]
   },
   {
    "t": "IVA y F29 sin sustos",
    "min": 5,
    "html": "<p>De cada venta con boleta o factura, una parte no es tuya: es el IVA (19%), y se lo pagas al SII cada mes en el Formulario 29. El problema aparece cuando esa plata se usa para otras cosas y el día del pago no está.</p>\n    <h3>Cómo se calcula, en simple</h3>\n    <p><strong>IVA a pagar = IVA de tus ventas − IVA de tus compras con factura.</strong> Para sacar el IVA de un precio que ya lo incluye, divide por 1,19.</p>\n    <div class=\"box\"><div class=\"lbl\">Ejemplo</div>\n      <p>En el mes vendiste $1.190.000 con IVA incluido: el IVA de tus ventas es $190.000. Compraste insumos con factura por $595.000: el IVA de tus compras es $95.000. Al SII le pagas la diferencia: <strong>$95.000</strong>. Por eso conviene pedir factura en cada compra del negocio.</p>\n    </div>\n    <h3>Plazos</h3>\n    <ul class=\"list\">\n      <li>La regla general es hasta el <strong>día 12</strong> del mes siguiente.</li>\n      <li>Si eres facturador electrónico y declaras y pagas por internet en sii.cl, el plazo llega hasta el <strong>día 20</strong>.</li>\n      <li>Si el día cae en fin de semana o feriado, pasa al día hábil siguiente.</li>\n    </ul>\n    <h3>El hábito que lo resuelve</h3>\n    <p>Aparta el IVA de cada venta apenas entra, en una cuenta o bolsillo aparte. Así el día del F29 la plata ya está ahí.</p>\n    \n    <p class=\"legal\">Información general, no asesoría tributaria. Revisa tu caso con tu contador; las fechas oficiales están en sii.cl.</p>",
    "tareas": [
     "Calcula cuánto IVA llevas acumulado este mes.",
     "Crea una cuenta o bolsillo aparte solo para el IVA.",
     "Pídele a tu contador que te confirme tu plazo y tu régimen tributario."
    ]
   },
   {
    "t": "Deudas: cuál pagar primero",
    "min": 4,
    "html": "<p>No todas las deudas son malas. Un crédito para comprar una máquina que genera más ventas puede ser una buena decisión. El problema es la deuda cara usada para pagar gastos del mes, porque crece sola.</p>\n    <h3>Ordénalas en una tabla</h3>\n    <ul class=\"list\">\n      <li><strong>Anota cada deuda:</strong> a quién, cuánto debes, cuota mensual y tasa de interés.</li>\n      <li><strong>Paga primero la más cara</strong> (la de mayor tasa: suelen ser avances en efectivo, líneas de crédito y tarjetas), mientras pagas el mínimo en las demás.</li>\n      <li><strong>No pagues gastos del mes con deuda cara.</strong> Si lo estás haciendo, es una señal de que el margen o la cobranza tienen un problema (lecciones 3 y 4).</li>\n      <li><strong>Conversa antes de atrasarte.</strong> Renegociar plazos antes de caer en mora siempre es más fácil que después.</li>\n    </ul>",
    "tareas": [
     "Haz la tabla con todas tus deudas y su tasa.",
     "Marca la más cara: esa es la primera que vas a pagar.",
     "Revisa si algún gasto del mes lo estás pagando con deuda cara."
    ]
   }
  ],
  "quiz": [
   {
    "p": "¿Por qué conviene pagarse un sueldo fijo en vez de sacar plata cuando se necesita?",
    "o": [
     "Porque así se pagan menos impuestos",
     "Porque permite saber si el negocio realmente gana o pierde",
     "Porque lo exige el SII a todas las empresas",
     "Porque el banco lo pide para dar créditos"
    ]
   },
   {
    "p": "Un servicio se vende a $10.000 sin IVA y su costo variable es $4.000. Los costos fijos son $1.200.000 al mes. ¿Cuál es el punto de equilibrio?",
    "o": [
     "120 servicios",
     "300 servicios",
     "200 servicios",
     "400 servicios"
    ]
   },
   {
    "p": "En el flujo de caja, en la columna «Entra» se anota…",
    "o": [
     "Lo que de verdad se va a cobrar esa semana",
     "Todo lo que se va a facturar en el mes",
     "Las ventas del año pasado",
     "El saldo de la cuenta corriente"
    ]
   },
   {
    "p": "Vendiste $2.380.000 con IVA incluido. ¿Cuánto IVA hay en esas ventas?",
    "o": [
     "$452.200",
     "$238.000",
     "$380.000",
     "$190.000"
    ]
   },
   {
    "p": "Tienes una tarjeta, una línea de crédito y un crédito de consumo. ¿Cuál conviene pagar primero?",
    "o": [
     "La de menor cuota mensual",
     "La más antigua",
     "La que tiene la tasa de interés más alta",
     "Da lo mismo cuál"
    ]
   }
  ]
 },
 {
  "id": "gestion",
  "titulo": "Dirige tu negocio en una hora a la semana",
  "icono": "gestion",
  "color": "#2F5BFF",
  "resumen": "Metas claras, un responsable por tarea, tus números a la vista y una reunión semanal que hace avanzar al equipo.",
  "lecciones": [
   {
    "t": "Tu plan en una hoja",
    "min": 5,
    "html": "<p>Si la meta del negocio vive solo en tu cabeza, tu equipo no puede ayudarte a alcanzarla. El primer paso para dirigir con orden es escribir hacia dónde vas, en una sola hoja, con palabras simples.</p><h3>Lo que va en tu hoja</h3><ul class=\"list\"><li><strong>Para qué existe tu negocio</strong>, en una frase.</li><li><strong>Dónde quieres estar en 3 años:</strong> ventas, clientes, locales o tamaño del equipo.</li><li><strong>La meta de este año:</strong> cuánto quieres vender y cuánto quieres ganar.</li><li><strong>Las metas de este trimestre:</strong> pocas, concretas y con fecha. Cada una con un solo responsable.</li></ul><div class=\"box\"><div class=\"lbl\">Ejemplo</div><p>Una panadería de Quilpué escribe: en 3 años, un segundo local. Este año, vender $180.000.000. Este trimestre: lanzar pedidos por WhatsApp (Ana), bajar la merma al 5% (Pedro) y contratar un panadero para la tarde (dueño).</p></div><p>Las metas del trimestre no son el trabajo de todos los días: son proyectos que acercan el negocio a la meta del año. Si todo es meta, nada lo es. Mejor tres que se cumplen que diez que quedan a medias.</p>",
    "tareas": [
     "Escribe en una frase para qué existe tu negocio.",
     "Define la meta de ventas de este año.",
     "Elige tus metas para los próximos 3 meses, cada una con un responsable."
    ]
   },
   {
    "t": "Un dueño para cada tarea",
    "min": 5,
    "html": "<p>Cuando todo pasa por el dueño del negocio, el negocio no puede crecer más allá de las horas que tiene esa persona. La salida no siempre es contratar más gente: muchas veces basta con dejar claro quién responde por qué.</p><h3>Arma tu mapa de responsables</h3><ul class=\"list\"><li>Divide el negocio en áreas, no en personas: vender y atender, producir o entregar, cobrar y administrar.</li><li>En cada área anota lo que hay que cuidar. Por ejemplo, en administración: cobranza, pago a proveedores, impuestos y reportes.</li><li>Pon <strong>un solo nombre</strong> a cargo de cada área. Si dos personas responden por lo mismo, en la práctica no responde nadie.</li><li>Conversa con cada responsable qué se espera de su área y cómo se va a medir.</li></ul><div class=\"box\"><div class=\"lbl\">Señal de alerta</div><p>Si tu nombre aparece en más de dos áreas, ahí está el cuello de botella. Elige qué vas a soltar primero, a quién se lo vas a traspasar y en qué fecha.</p></div>",
    "tareas": [
     "Haz la lista de áreas de tu negocio.",
     "Pon un solo responsable en cada una.",
     "Elige una tarea tuya para traspasar este mes."
    ]
   },
   {
    "t": "Tus números cada semana y los problemas a la vista",
    "min": 5,
    "html": "<p>Esperar el cierre de mes para saber cómo vas es como manejar mirando por el espejo retrovisor. Revisar unos pocos números cada semana te muestra los problemas cuando todavía se pueden corregir.</p><h3>Tu tablero semanal</h3><ul class=\"list\"><li>Elige los números que mejor muestran la salud del negocio. Por ejemplo: ventas, caja, por cobrar, pedidos atrasados, clientes nuevos y cotizaciones enviadas.</li><li>Cada número tiene una <strong>meta</strong> y una persona que lo informa.</li><li>Se mira el mismo día cada semana. Si un número se sale de su meta, pasa a la lista de problemas.</li></ul><h3>La lista de problemas</h3><p>Una lista abierta, en un lugar que todos vean, donde cualquiera del equipo anota lo que no está funcionando. Cada semana se toman los más importantes y se trabajan en tres pasos: <strong>buscar la causa de fondo</strong>, <strong>decidir qué se hace</strong> y <strong>dejar un responsable con fecha</strong>.</p><div class=\"box\"><div class=\"lbl\">Ejemplo</div><p>Los pedidos atrasados llegan a 9 cuando la meta es 2. En vez de apurar al equipo, se busca la causa: el proveedor entrega los jueves. La decisión es pedir los lunes. Responsable: Pedro, esta semana.</p></div>",
    "tareas": [
     "Elige tus primeros números semanales con su meta.",
     "Crea la lista de problemas donde todos la vean.",
     "Busca la causa de fondo del problema que más se repite."
    ]
   },
   {
    "t": "Procesos simples y una reunión que sirve",
    "min": 6,
    "html": "<p>Lo que funciona bien en tu negocio tiene que salir igual sin importar quién lo haga. Para eso sirven los procesos escritos. Y para que el plan avance, una reunión semanal corta y siempre igual.</p><h3>Procesos en una página</h3><ul class=\"list\"><li>Identifica las formas de trabajar que más pesan: cómo se vende, cómo se atiende, cómo se entrega, cómo se cobra.</li><li>Escribe cada una en pasos cortos, como una receta. Si no cabe en una página, está muy detallada.</li><li>Muéstrala al equipo, pídele que la siga y ajústala cuando algo cambie.</li></ul><div class=\"box\"><div class=\"lbl\">Una reunión semanal que hace avanzar</div><p>Mismo día, misma hora, una hora como máximo. 1. Los números de la semana. 2. ¿Cómo van las metas del trimestre? 3. ¿Se hicieron los compromisos de la semana pasada? 4. Problemas de la lista: causa, decisión y responsable. 5. Compromisos nuevos, con nombre y fecha.</p></div><p>La clave no es la reunión en sí, sino la constancia: semana a semana, los problemas se resuelven en vez de acumularse.</p>",
    "tareas": [
     "Haz la lista de tus formas de trabajar más importantes.",
     "Escribe la primera en una página.",
     "Agenda la reunión semanal fija con tu equipo, aunque sean dos personas."
    ]
   }
  ],
  "quiz": [
   {
    "p": "¿Qué conviene hacer con las metas del trimestre?",
    "o": [
     "Poner todas las que se nos ocurran",
     "Dejarlas en la cabeza del dueño",
     "Elegir pocas y concretas, cada una con un solo responsable",
     "Cambiarlas cada semana"
    ]
   },
   {
    "p": "Un área del negocio tiene dos responsables. ¿Qué pasa en la práctica?",
    "o": [
     "Es lo ideal, se reparten el trabajo",
     "Es lo mismo que no tener ninguno",
     "Mejora la calidad del trabajo",
     "No importa mientras se lleven bien"
    ]
   },
   {
    "p": "¿Cada cuánto se revisan los números del tablero?",
    "o": [
     "Cada semana, el mismo día",
     "Una vez al mes",
     "Solo cuando hay un problema",
     "Una vez al año"
    ]
   },
   {
    "p": "¿Cómo se trabaja un problema de la lista?",
    "o": [
     "Se discute hasta que todos estén de acuerdo",
     "Se le pasa al dueño",
     "Se espera a que se resuelva solo",
     "Se busca la causa de fondo, se decide qué hacer y se deja un responsable con fecha"
    ]
   },
   {
    "p": "¿Cómo debe escribirse un proceso?",
    "o": [
     "Con todo el detalle posible, aunque sean 30 páginas",
     "En pasos cortos, como una receta, en una página",
     "No hace falta escribirlo si el equipo lo sabe",
     "Solo lo escribe el dueño y no se comparte"
    ]
   }
  ]
 },
 {
  "id": "ia",
  "titulo": "IA para tu negocio",
  "icono": "ia",
  "color": "#D6006E",
  "resumen": "Qué puede hacer hoy la inteligencia artificial en una pyme y por dónde empezar sin perder plata.",
  "lecciones": [
   {
    "t": "Qué es la IA y qué no es",
    "min": 5,
    "html": "<p>La inteligencia artificial (IA) que usamos hoy, como Claude, ChatGPT o Gemini, es un programa que entiende y escribe texto, lee documentos e imágenes, y puede seguir instrucciones. No es magia ni reemplaza a tu equipo: es una herramienta que hace muy rápido lo que antes tomaba horas.</p><h3>Dos niveles muy distintos</h3><ul class=\"list\"><li><strong>IA suelta:</strong> la abres en el navegador, le pides algo y copias el resultado. Sirve para escribir, resumir o pedir ideas. Ahorra minutos.</li><li><strong>IA conectada:</strong> trabaja dentro de tus sistemas, con tus datos reales: tus clientes, tus precios, tus pedidos, tus pagos. Ahorra horas cada día y atiende aunque no estés.</li></ul><div class=\"box\"><div class=\"lbl\">Lo que la IA hace bien</div><p>Responder preguntas repetidas, clasificar y resumir información, redactar mensajes, leer documentos y extraer datos, y detectar cosas fuera de lo normal en tus números.</p></div><div class=\"box\"><div class=\"lbl\">Lo que no conviene dejarle sola</div><p>Decisiones con plata o con clientes que no puedes deshacer. Siempre debe haber una regla clara de qué puede hacer sola y qué le pasa a una persona.</p></div>",
    "tareas": [
     "Abre una IA (Claude, ChatGPT o Gemini) y pídele que resuma un correo largo de tu negocio.",
     "Anota 3 preguntas que tus clientes hacen todos los días.",
     "Piensa qué pasaría si esas preguntas se respondieran solas."
    ]
   },
   {
    "t": "Atención por WhatsApp con IA",
    "min": 5,
    "html": "<p>WhatsApp es donde te escriben tus clientes. Si contestas tarde, se van con la competencia. Un asistente de IA conectado a tu negocio puede responder al instante, a cualquier hora.</p><h3>Lo que puede hacer un buen asistente</h3><ul class=\"list\"><li>Responder preguntas con tus precios, horarios y condiciones reales.</li><li>Cotizar según lo que pide el cliente.</li><li>Agendar horas, retiros o entregas directo en tu calendario o en tu ruta.</li><li>Informar el estado de un pedido, buscándolo en tu sistema.</li><li>Pasarle la conversación a una persona cuando hace falta.</li></ul><div class=\"box\"><div class=\"lbl\">Un caso real</div><p>Ladys Lavandería, en Concón, tiene una asistente de IA construida por Top Kreativa que atiende su WhatsApp, cotiza, agenda retiros y entregas, y consulta el estado de cada pedido en su sistema.</p></div><p>Hoy WhatsApp ya trae un asistente básico que responde preguntas. La diferencia está en conectarlo a tu operación: que agende de verdad, que sepa si el pedido está listo y que cobre.</p>",
    "tareas": [
     "Cuenta cuántos mensajes recibes al día y cuántos llegan fuera de horario.",
     "Escribe las 10 preguntas más frecuentes con su respuesta.",
     "Define qué casos siempre debe atender una persona."
    ]
   },
   {
    "t": "Cobranza, facturas y reportes que se hacen solos",
    "min": 5,
    "html": "<p>Muchas horas del dueño se van en tareas de oficina que siempre se hacen igual. Son las primeras candidatas para automatizar.</p><ul class=\"list\"><li><strong>Cobranza:</strong> recordatorios antes y después del vencimiento, con link de pago. Cuando el cliente paga, el pago queda aplicado en tu sistema sin que nadie lo anote.</li><li><strong>Boletas y facturas:</strong> se emiten solas al vender o al recibir el pago. <a href=\"https://neofolio.app/\" target=\"_blank\" rel=\"noopener\">Neofolio</a>, de Top Kreativa, emite en el SII directo desde tu sistema.</li><li><strong>Reportes:</strong> cada mañana te llegan los números de ayer al WhatsApp o al correo: ventas, caja, por cobrar y pedidos atrasados.</li><li><strong>Revisión con IA:</strong> la IA revisa los movimientos y te avisa de lo que no calza, como un pago repetido o una orden sin cobrar.</li></ul><div class=\"box\"><div class=\"lbl\">Cómo calcular si conviene</div><p>Suma las horas al mes que hoy se van en esa tarea y multiplícalas por lo que vale esa hora. Compáralo con lo que cuesta automatizarla. Casi siempre la cobranza y la facturación se pagan solas en pocos meses.</p></div>",
    "tareas": [
     "Anota cuántas horas al mes se van en cobranza y facturación.",
     "Calcula cuánto cuestan esas horas.",
     "Elige cuál automatizar primero."
    ]
   },
   {
    "t": "Por dónde empezar sin perder plata",
    "min": 5,
    "html": "<p>El error más común es comprar una herramienta de moda antes de saber qué problema resuelve. Este es el orden que funciona.</p><ul class=\"list\"><li><strong>1. Elige un problema concreto:</strong> el que más horas o más clientes te cuesta.</li><li><strong>2. Mide cómo está hoy:</strong> horas, mensajes sin responder, pagos atrasados.</li><li><strong>3. Parte chico:</strong> una sola tarea, probada con datos reales.</li><li><strong>4. Mide de nuevo</strong> después de un mes y decide si se amplía.</li><li><strong>5. Cuida los datos de tus clientes:</strong> en Chile, la Ley 21.719 de protección de datos personales exige acordar por escrito cómo los trata quien te presta el servicio.</li></ul><div class=\"box\"><div class=\"lbl\">Preguntas antes de contratar</div><p>¿Se conecta con mi sistema o tendré que copiar datos? ¿Qué pasa si quiero cambiarme? ¿Dónde quedan los datos de mis clientes? ¿El precio es cerrado o cambia a mitad de camino? ¿Puedo probarlo antes?</p></div><p>Si quieres, revisamos tu caso: te decimos si se puede construir, cuánto cuesta y en cuánto tiempo, por escrito y sin compromiso.</p>",
    "tareas": [
     "Escribe el problema que más te cuesta hoy, en una frase.",
     "Mide cómo está ese problema esta semana.",
     "Haz el diagnóstico gratis de Top Kreativa para ver tu punto de partida."
    ]
   }
  ],
  "quiz": [
   {
    "p": "¿Cuál es la diferencia principal entre «IA suelta» e «IA conectada»?",
    "o": [
     "La conectada es más cara",
     "La conectada trabaja con los datos reales de tu negocio",
     "La suelta solo funciona en inglés",
     "No hay diferencia"
    ]
   },
   {
    "p": "¿Qué conviene NO dejarle sola a la IA?",
    "o": [
     "Responder preguntas frecuentes",
     "Resumir documentos",
     "Decisiones con plata o con clientes que no se pueden deshacer",
     "Redactar mensajes"
    ]
   },
   {
    "p": "¿Qué distingue a un buen asistente de WhatsApp del asistente básico?",
    "o": [
     "Que usa más emojis",
     "Que responde más largo",
     "Que está conectado a la operación: agenda, consulta pedidos y cobra",
     "Que nunca pasa la conversación a una persona"
    ]
   },
   {
    "p": "¿Cuál es el primer paso para empezar con IA sin perder plata?",
    "o": [
     "Elegir un problema concreto que hoy cueste horas o clientes",
     "Comprar la herramienta más popular",
     "Automatizar todo el negocio de una vez",
     "Esperar a que la IA sea más barata"
    ]
   },
   {
    "p": "¿Qué ley chilena regula cómo se tratan los datos personales de tus clientes?",
    "o": [
     "Ley 19.496",
     "Ley 20.393",
     "Ley 21.719",
     "Ley 18.046"
    ]
   }
  ]
 },
 {
  "id": "digital",
  "titulo": "Presencia digital que vende",
  "icono": "digital",
  "color": "#F59E0B",
  "resumen": "Google, tu web, redes y WhatsApp funcionando juntos para que te encuentren y te escriban.",
  "lecciones": [
   {
    "t": "Tu ficha de Google y las reseñas",
    "min": 5,
    "html": "<p>Cuando alguien busca «lavandería en Concón» o «taller cerca de mí», lo primero que ve es el mapa de Google con las fichas de los negocios. Es gratis y es donde más clientes nuevos se deciden.</p><h3>Una ficha que convence</h3><ul class=\"list\"><li>Nombre real del negocio, categoría correcta y dirección o zona de atención.</li><li>Horarios al día, incluidos los feriados.</li><li>Fotos reales: el local, el equipo, los productos o trabajos terminados.</li><li>Teléfono o WhatsApp y enlace a tu web.</li><li>Servicios o productos con una descripción breve.</li></ul><h3>Reseñas</h3><p>Pide la reseña justo después de una buena experiencia, con un enlace directo. Responde todas, también las malas: con calma, agradeciendo y ofreciendo una solución. Quien lee mira tanto la reseña como tu respuesta.</p><div class=\"box\"><div class=\"lbl\">Ojo</div><p>Nunca compres reseñas ni ofrezcas descuentos a cambio de ellas: va contra las reglas de Google y te pueden borrar la ficha.</p></div>",
    "tareas": [
     "Revisa tu ficha de Google y completa lo que falte.",
     "Sube 5 fotos reales.",
     "Pide una reseña a 3 clientes contentos esta semana."
    ]
   },
   {
    "t": "Una web que trabaje por ti",
    "min": 5,
    "html": "<p>Una web que solo dice «quiénes somos» no trabaja. Una web que vende hace una de tres cosas: <strong>cotiza, agenda o lleva a WhatsApp</strong> con un mensaje listo.</p><h3>Lo mínimo que debe tener</h3><ul class=\"list\"><li>En la primera pantalla: qué haces, para quién y un botón de acción.</li><li>Precios o «desde», si tu rubro lo permite: la gente se va cuando no encuentra el precio.</li><li>Pruebas: clientes reales, fotos de trabajos, reseñas.</li><li>Que cargue rápido en el celular: la mayoría de las visitas llega desde el teléfono.</li><li>Medición: saber cuántas personas llegan y cuántas escriben.</li></ul><div class=\"box\"><div class=\"lbl\">Ejemplo</div><p>Un taller mecánico cambia su botón «Contacto» por «Cotiza tu mantención por WhatsApp», con un mensaje que ya trae la marca y el año del auto. Los mensajes llegan con la información lista para responder.</p></div>",
    "tareas": [
     "Abre tu web en el celular y cronometra cuánto tarda.",
     "Revisa si la primera pantalla dice qué haces y tiene un botón claro.",
     "Cambia el botón de contacto por uno de WhatsApp con mensaje listo."
    ]
   },
   {
    "t": "Redes sociales con ritmo",
    "min": 5,
    "html": "<p>En redes gana la constancia, no la perfección. Publicar dos veces por semana todas las semanas funciona mejor que diez publicaciones un mes y nada el siguiente.</p><h3>Un calendario simple</h3><ul class=\"list\"><li><strong>Educa:</strong> un consejo útil de tu rubro.</li><li><strong>Muestra:</strong> tu trabajo, un antes y después, tu equipo.</li><li><strong>Prueba:</strong> lo que dice un cliente contento.</li><li><strong>Vende:</strong> una oferta o servicio con llamado a escribir.</li></ul><p>Rota entre estos cuatro tipos. Los videos cortos verticales llegan a más personas que las fotos. Y mide lo que importa: no los «me gusta», sino cuántos mensajes trae cada publicación.</p><div class=\"box\"><div class=\"lbl\">Con IA</div><p>La IA te ayuda a sacar ideas, escribir los textos y producir imágenes o videos con tu marca en una fracción del tiempo. Tú pones la experiencia y las fotos reales.</p></div>",
    "tareas": [
     "Arma el calendario de las próximas 4 semanas con 2 publicaciones por semana.",
     "Graba un video corto mostrando tu trabajo.",
     "Anota cuántos mensajes trae cada publicación."
    ]
   },
   {
    "t": "WhatsApp Business y publicidad medida",
    "min": 6,
    "html": "<p>Todo lo anterior lleva al mismo lugar: una conversación por WhatsApp. Si ahí se pierde el cliente, se perdió todo el esfuerzo.</p><h3>WhatsApp Business bien configurado</h3><ul class=\"list\"><li>Perfil completo: horario, dirección, catálogo y enlace a tu web.</li><li>Respuestas rápidas para las preguntas de siempre.</li><li>Etiquetas por estado: nuevo, cotizado, cliente, por cobrar.</li><li>Cuando crezcas, conectarlo a tu sistema para que varias personas (o un asistente de IA) atiendan el mismo número.</li></ul><h3>Publicidad que se mide</h3><p>Antes de gastar en anuncios de Meta (Facebook e Instagram) o Google, define cómo vas a saber si funcionaron: conversaciones iniciadas, cotizaciones o ventas. Parte con un presupuesto chico, mide una o dos semanas y sube solo lo que trae clientes.</p><div class=\"box\"><div class=\"lbl\">Regla práctica</div><p>Si no puedes decir cuántos clientes te trajo un anuncio, no sabes si te conviene. Lo que no se mide, se apaga.</p></div>",
    "tareas": [
     "Completa tu perfil de WhatsApp Business y crea 5 respuestas rápidas.",
     "Crea etiquetas por estado de cliente.",
     "Antes de tu próximo anuncio, escribe cómo vas a medir si funcionó."
    ]
   }
  ],
  "quiz": [
   {
    "p": "¿Qué es lo más importante para que una ficha de Google convenza?",
    "o": [
     "Tener muchos seguidores en Instagram",
     "Información completa, horarios al día, fotos reales y reseñas respondidas",
     "Un logo muy elaborado",
     "Publicar ofertas todos los días"
    ]
   },
   {
    "p": "¿Qué hace una web que vende?",
    "o": [
     "Muestra la historia de la empresa",
     "Tiene muchas animaciones",
     "Solo tiene un formulario de contacto",
     "Cotiza, agenda o lleva a WhatsApp con un mensaje listo"
    ]
   },
   {
    "p": "En redes sociales, ¿qué funciona mejor?",
    "o": [
     "Publicar con un ritmo constante todas las semanas",
     "Publicar mucho un mes y descansar el siguiente",
     "Publicar solo cuando hay ofertas",
     "Copiar lo que hace la competencia"
    ]
   },
   {
    "p": "¿Qué número conviene mirar para saber si una publicación funcionó?",
    "o": [
     "Los «me gusta»",
     "Los seguidores nuevos",
     "Cuántos mensajes o consultas trajo",
     "Las veces que se compartió"
    ]
   },
   {
    "p": "¿Qué conviene hacer con las reseñas?",
    "o": [
     "Comprarlas para tener más",
     "Ofrecer descuentos a cambio",
     "Responder solo las buenas",
     "Pedirlas después de una buena experiencia y responderlas todas"
    ]
   }
  ]
 }
];
