La inteligencia artificial en seguros ya tiene casos públicos en Argentina: asistentes que toman denuncias, cotizadores para productores, validación de daños por foto y modelos de detección de fraude. Para quien decide, la pregunta es por dónde empezar, qué necesita de sus sistemas y qué espera la Superintendencia de Seguros de la Nación (SSN).

Esta guía ordena esas decisiones con un criterio explícito, casos argentinos con fuente y fecha, y la postura de la SSN citada textual. El recorrido arranca por lo que reclama el asegurado y termina en los pasos para empezar sin tocar el core.

## Qué reclama hoy el asegurado y cuánto le cuesta a la aseguradora

El volumen de siniestros explica por qué cada trámite manual pesa: en el segundo trimestre de 2026 se pagaron 1.030.383 siniestros, el 65,4% de automotores ([informe SSN 2T-2026](https://100seguro.com.ar/wp-content/uploads/2026/09/Informe-SSN-Polizas-y-Siniestros-2T-2026.pdf)). La SSN publica siniestros pagados, pero no reclamos por motivo. La tabla resume los reclamos con evidencia pública y el problema interno que generan.

| Reclamo del asegurado | Qué se publicó | Problema interno |
| --- | --- | --- |
| Pagos fuera de plazo | La SSN multó a Galeno Seguros con $28,3 M por 15 denuncias de pagos fuera de plazo (Res. SSN 255/2026; [100% Seguro, 17/06/2026](https://100seguro.com.ar/la-ssn-multo-a-compania-de-seguros-por-demoras-en-el-pago-de-indemnizaciones/)) | Liquidación y pago con seguimiento manual |
| Reparaciones demoradas sin información | Condena de $31 M por 16 meses de demora en reparar un vehículo ([Poder Judicial de Río Negro, 19/06/2026](https://comunicacionjudicial.jusrionegro.gov.ar/condenan-a-una-aseguradora-por-demorar-mas-de-un-ano-en-reparar-un-vehiculo/)) y otra de $44 M en San Isidro ([Infobae, 02/10/2026](https://www.infobae.com/judiciales/2026/10/02/choco-contra-un-camion-y-la-justicia-cuestiono-la-desidia-desinteres-y-desprecio-de-la-aseguradora-confirmaron-una-indemnizacion-millonaria/)). Son casos, sin frecuencia | Llamadas repetidas y riesgo de juicio |
| Denuncia lenta | La Segunda: "Antes podía llevar días entre mails y llamados" ([Cronista, 01/09/2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)) | Expediente incompleto y armado manual |
| Siniestros rechazados y aumentos en la renovación | Motivos que la SSN nombra en su [portal de consultas y denuncias](https://www.argentina.gob.ar/superintendencia-de-seguros/consultas-y-denuncias) y en sus [preguntas frecuentes de automotor](https://www.argentina.gob.ar/superintendencia-de-seguros/portal-ciudadano/preguntas-frecuentes/automotor), sin cifras | Contact center y retención |
| ART | 87.553 demandas entre enero y agosto de 2026, con una proyección de más de 138.000 en el año ([La Gaceta](https://www.lagaceta.com.ar/nota/1155317/sociedad/pese-reforma-laboral-juicios-riesgos-trabajo-subieron-11porciento-agosto-proyectan-record-para-2026.html), con datos de la UART) | Litigiosidad y costo legal |

El dato de ART mide juicios, y los fallos de reparación son casos puntuales. Sirven para ubicar dónde se genera el costo; para medir frecuencia hace falta la línea de base de cada compañía.

## Qué automatizar primero

El orden que conviene seguir va de los pedidos más repetitivos del asegurado a los procesos que exigen más datos y más control. Este orden es un criterio de Data Voices basado en frecuencia del reclamo, integración necesaria y riesgo regulatorio; no es una medición.

| # | Reclamo del asegurado | Problema interno | Automatización | Antecedente en Argentina |
| --- | --- | --- | --- | --- |
| 1 | Pide póliza, cupones o el estado del trámite y no lo consigue rápido | Contact center cargado con pedidos repetitivos | Autogestión por WhatsApp conectada al core, con derivación a una persona | La Caja (Letizia), Mercantil Andina (Andi), Galicia Seguros (Laia) |
| 2 | Denunciar el siniestro lleva días | Expediente incompleto y armado manual | Denuncia guiada con fotos y datos completos; triage por tipo y complejidad | La Segunda, La Perseverancia, Sancor Seguros (Cori) |
| 3 | No sabe en qué estado está la reparación o el pago | Llamadas repetidas, riesgo de denuncia ante la SSN y de juicio | Avisos proactivos desde los eventos del sistema de siniestros | Sin antecedente local encontrado |
| 4 | Cotización y renovación lentas vía productor | El productor depende de la compañía para cotizar y emitir | Cotizador conversacional para productores hasta la emisión | Sancor Seguros, Provincia ART, Galicia Seguros |
| 5 | La liquidación tarda | Inspección y dictamen manuales | Validación de daño por foto y dictamen preliminar, con una persona que decide | La Caja, Sancor Seguros, San Cristóbal |
| 6 | La prima sube | Fraude y costo de investigación | Modelos de anomalías y cruce de historial | Federación Patronal, CESVI (base sectorial) |

### Autogestión del asegurado

Un asistente responde póliza, cupones y estado del trámite desde los datos del core y deriva a una persona cuando la consulta lo pide. La Caja informó que el 30% de las llamadas eran pedidos de documentación y que, al automatizarlos, "bajamos un 30% de la carga de trabajo del contact center", según la compañía ([Cronista, 01/09/2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)). Un [asistente de IA para WhatsApp](/cecilia) resuelve la conversación; cuánto puede responder sin derivar depende de la integración, y ahí está la [diferencia entre un agente de IA y un chatbot](/blog/agente-de-ia-vs-chatbot).

### Denuncia guiada y triage

El asegurado carga datos y fotos en un flujo guiado y el expediente llega completo. Después, un modelo clasifica la denuncia por tipo y complejidad y la asigna. La Perseverancia describió clasificación y priorización automática de denuncias ([Todo Riesgo](https://todoriesgo.com.ar/perseverancia-seguros-conflictos-siniestros/)).

### Avisos proactivos de estado

Cada cambio en el sistema de siniestros (inspección, aprobación, pago) dispara un aviso al asegurado. No encontramos un antecedente local publicado. Es el punto que conecta con los fallos por falta de información sobre el estado de la reparación.

### Cotizador para productores

El productor asesor cotiza y avanza hasta la emisión por un canal conversacional, sin depender de la compañía para cada paso. Requiere que el sistema de emisión acepte escrituras desde ese canal, y por eso la facilidad es media.

### Validación de daño y dictamen preliminar

El sistema analiza fotos del daño y prepara un dictamen preliminar en casos simples; una persona revisa y decide. La Caja contó que, si la IA valida el daño en la foto, el trámite sigue sin inspección ([Cronista, 01/09/2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)). Este nivel exige datos históricos ordenados, que es el trabajo de [IA sobre tus datos](/servicios/ia-sobre-datos).

### Fraude

Los modelos de anomalías cruzan denuncias con historial y señales de la industria. Las cifras disponibles son de la industria y no son comparables entre sí. CESVI informó que el 21% de 23.200 siniestros analizados tuvo indicios de fraude, con datos a mayo de 2023 ([Infobae, 07/07/2023](https://www.infobae.com/economia/2023/07/07/aseguran-que-los-problemas-con-las-importaciones-aceleraron-el-robo-de-vehiculos-ruedas-y-autopartes/)). La Asociación de Aseguradores Argentinos (Adeaa), por boca de su presidente, Aldo Álvarez, estimó que alrededor de un tercio de las denuncias de siniestros en automotores tiene algún indicio de fraude ([La Nación, 15/03/2026](https://www.lanacion.com.ar/economia/fraudes-en-siniestros-el-desafio-del-sector-asegurador-nid15032026/)). CESVI ofrece además una [base sectorial](https://home.cesvi.com.ar/Page/ViewPage/SistemaSofiaG2).

En ART, La Segunda prueba visión por computadora para ergonomía ([Cronista, 01/09/2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)). Es una prueba, todavía sin resultados publicados.

## Qué ya hicieron las aseguradoras en Argentina

Las aseguradoras argentinas ya usan IA en denuncia, liquidación, fraude y canal de productores, y lo comunican como iniciativas propias. Estos son los casos públicos, con fuente y fecha:

- **Sancor Seguros.** Cori, asistente con IA para la denuncia de siniestros por voz las 24 horas ([Panorama Asegurador, 25/08/2026](https://panoramaasegurador.com/sancor-seguros-presento-a-cori-su-nuevo-asistente-virtual-con-inteligencia-artificial-para-la-gestion-y-denuncia-de-siniestros/)). Dictámenes preliminares de responsabilidad civil y evaluación de daños de baja complejidad "sin perjuicio del control y la supervisión humana", y próximamente IA en la toma de denuncias ([Todo Riesgo, 26/11/2025](https://todoriesgo.com.ar/sancor-seguros-proactiva-conflictos/)). Cotizador con IA para productores por WhatsApp ([Todo Riesgo](https://todoriesgo.com.ar/sancor-seguros-herramienta-ia-cotizacion-productores/)). La compañía también resume su uso de IA en su [blog del 80 aniversario](https://www.sancorseguros.com.ar/blog/80-aniversario), fecha no publicada.
- **La Segunda.** Denuncia de siniestros por WhatsApp: "Antes podía llevar días entre mails y llamados; ahora se resuelve en minutos". Evaluación de daños por fotos en desarrollo y visión por computadora en la ART ([Cronista, 01/09/2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)).
- **La Caja.** Letizia atiende y vende pólizas; según la compañía, la carga del contact center bajó 30%. Validación de daño por foto ([Cronista, 01/09/2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)).
- **Federación Patronal.** IA para detección temprana de fraude, con modelos propios y de terceros ([Todo Riesgo, 03/12/2025](https://todoriesgo.com.ar/federacion-patronal-enfoque-integral/)).
- **Galicia Seguros.** Laia, asistente de IA generativa desarrollado con Microsoft y NTT Data para venta, suscripción, atención, siniestros y fraude, con una segunda etapa en el canal de productores ([iProfesional, 12/06/2024](https://www.iprofesional.com/tecnologia/407870-inteligencia-artificial-galicia-lanza-un-asistente-para-seguros)).
- **San Cristóbal.** IA en la inspección previa automotor, más de 40.000 por mes ([Todo Riesgo](https://todoriesgo.com.ar/san-cristobal-proceso-tercero/), fecha no publicada).
- **La Perseverancia.** Clasificación y priorización automática de denuncias, estimación de costos y detección de anomalías ([Todo Riesgo](https://todoriesgo.com.ar/perseverancia-seguros-conflictos-siniestros/)).
- **Mercantil Andina.** Andi, asistente en web y WhatsApp para póliza y cupones ([sitio oficial](https://mercantilandina.com.ar/)).
- **Provincia ART.** Asistente con IA para productores: contratos, endosos y estados de cuenta ([100% Seguro](https://100seguro.com.ar/provincia-art-lanza-su-nuevo-asistente-virtual-con-inteligencia-artificial-para-pas/)).

El patrón se repite: atención y denuncia primero, liquidación de casos simples con supervisión humana después, y el productor incluido en el diseño.

## Qué espera la SSN y cómo cuidar los datos

La SSN no tiene una norma específica sobre IA, pero fijó una postura de supervisión y sanciona las demoras que la automatización busca reducir. Lo que sigue cita las fuentes y no reemplaza el asesoramiento legal de tu equipo.

La [Res. SSN 733/2019](https://www.boletinoficial.gob.ar/detalleAviso/primera/213806/20190821) creó la Mesa de Innovación en Seguros e Insurtechs y menciona la inteligencia artificial. La modificó la [Res. SSN 483/2022](https://www.boletinoficial.gob.ar/detalleAviso/primera/265786/20220706).

Valeria Hirschhorn, de la SSN, definió el enfoque del organismo: "no es el de prohibir, es supervisar con inteligencia". Y advirtió: "Adoptar IA sin una gobernanza adecuada, sin pruebas, sin controles y sin una clara trazabilidad de las decisiones no es innovar" ([argentina.gob.ar](https://www.argentina.gob.ar/noticias/la-ssn-participo-de-actuaria)).

La multa a Galeno Seguros muestra que la SSN sanciona los pagos fuera de plazo. Automatizar el seguimiento de plazos reduce ese riesgo, siempre que la decisión de cobertura y de rechazo siga en manos de una persona y quede registrada.

La [Ley 25.326 de Protección de Datos Personales](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm) protege los datos de asegurados y define la información de salud como dato sensible ([inteligencia artificial en prepagas](/blog/inteligencia-artificial-en-prepagas)). En vida, accidentes personales y ART, ese dato aparece en cada siniestro, y el diseño tiene que limitar quién y qué sistema accede a él.

## Cómo empezar sin reemplazar el core

Se puede empezar sin reemplazar el core, porque los casos publicados se apoyan en canales e integraciones sobre los sistemas existentes. Un camino ordenado tiene seis pasos:

1. Elegir uno o dos procesos de la tabla de prioridades.
2. Medir la línea de base: volumen de llamadas, tiempos de denuncia y de pago.
3. Relevar qué sistemas exponen datos de pólizas y siniestros por API.
4. Definir reglas de derivación y quién decide cobertura y rechazos.
5. Lanzar un [piloto acotado](/blog/por-que-fallan-los-proyectos-de-ia) y medir contra la línea de base.
6. Incluir al productor asesor desde el diseño. Sancor planteó que las soluciones deben "acompañar y fortalecer la relación" con los productores ([Todo Riesgo, 26/11/2025](https://todoriesgo.com.ar/sancor-seguros-proactiva-conflictos/)).

Si necesitás un equipo que diseñe y construya estos [asistentes de IA](/servicios/asistentes-ia), o primero ordenar prioridades con [consultoría de IA](/servicios/consultoria) (con estos [criterios para elegir una consultora de IA](/blog/como-elegir-consultora-inteligencia-artificial)), el punto de partida es el mismo: un proceso concreto y una medición antes y después.

## Preguntas frecuentes

### ¿En qué procesos están usando IA las aseguradoras argentinas?

Los casos públicos cubren atención y autogestión, denuncia de siniestros, triage, validación de daños por foto, dictámenes preliminares, cotización para productores y detección de fraude. Sancor, La Segunda, La Caja, Galicia Seguros, Federación Patronal, San Cristóbal y La Perseverancia comunicaron iniciativas. Un índice de AACS indica que el 81% invirtió en IA en el último año.

### ¿Cómo se aplica IA en siniestros?

En denuncia, triage, inspección, liquidación y fraude. Sancor usa IA para dictámenes preliminares de responsabilidad civil y daños de baja complejidad con supervisión humana. San Cristóbal la aplica en la inspección previa automotor. La Caja valida daños por foto sin inspección. Federación Patronal la usa para detectar fraude de forma temprana.

### ¿Qué rol tiene el productor (PAS) cuando entra la IA?

El productor sigue a cargo del asesoramiento y gana herramientas. Al presentar Cori, Sancor aclaró que la automatización no reemplaza a su red de productores asesores, que continúa con el asesoramiento directo, y lanzó un cotizador con IA para productores. Galicia Seguros planificó una segunda etapa de Laia para el canal de productores.

### ¿Qué dice la SSN sobre usar IA?

La SSN no tiene una norma específica sobre IA. La Res. SSN 733/2019, modificada por la Res. 483/2022, creó la Mesa de Innovación en Seguros e Insurtechs y menciona la inteligencia artificial. Valeria Hirschhorn, de la SSN, definió su enfoque como supervisar con inteligencia, con gobernanza, pruebas, controles y trazabilidad de las decisiones.

### ¿Qué riesgos tiene la IA en seguros?

Los principales son decisiones sin trazabilidad, rechazos mal fundados y mal uso de datos personales. La SSN advierte sobre adoptar IA sin gobernanza, pruebas ni controles. La Ley 25.326 protege los datos de asegurados y trata la salud como dato sensible. Por eso la decisión de cobertura y rechazo queda con una persona.

### ¿Cuánto cuesta implementar inteligencia artificial en una aseguradora?

El costo depende de cuatro factores: cuántas integraciones con el core hacen falta, qué canales se atienden, qué volumen de consultas o siniestros se procesa y qué mantenimiento requiere la solución. Un asistente de autogestión con pocas integraciones requiere menos trabajo que un dictamen preliminar conectado a historial y reglas de cobertura.

### ¿Qué retorno se puede esperar?

No hay datos públicos de retorno en pesos para aseguradoras argentinas. Hay declaraciones de las compañías: La Caja informó que bajó 30% la carga de trabajo del contact center al automatizar pedidos de documentación, y La Segunda dijo que la denuncia pasó de días a minutos. El retorno real se mide contra la línea de base propia.

### ¿Por dónde empezar con IA en una aseguradora?

Conviene empezar por la atención y la autogestión del asegurado, seguir con la denuncia guiada y después avanzar sobre cotización y liquidación. El patrón de los casos públicos es arrancar por procesos de baja complejidad, con supervisión humana más intensa al principio, y sumar al productor asesor desde el diseño.

## Por dónde arrancar en tu aseguradora

Si tu contact center está cargado de pedidos de póliza y estado de trámites, empezá por la autogestión. Si tus datos de siniestros todavía no están integrados, ese es el primer proyecto antes de pensar en liquidación o fraude.

[Pedí un diagnóstico gratuito](/contacto)
