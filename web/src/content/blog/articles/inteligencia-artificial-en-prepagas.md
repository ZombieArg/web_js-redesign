La inteligencia artificial en prepagas ya dejó de ser una prueba aislada: varias empresas argentinas lanzaron asistentes, automatizaron reintegros o conectaron agentes a sus sistemas. El problema para quien decide es otro: con qué proceso arrancar, qué necesita de sus sistemas actuales y qué límites legales tiene que respetar. Esta guía ordena esas tres preguntas con un criterio explícito, casos públicos con fuente y fecha, y el texto de las leyes que aplican.

El recorrido arranca por el costo que hoy generan los trámites del afiliado, sigue con el orden de prioridades y termina en los pasos para empezar con los sistemas que ya tenés.

## Qué le pasa hoy al afiliado y cuánto le cuesta a la prepaga

Cada trámite que el afiliado no puede resolver solo se convierte en un costo interno: una llamada más al call center, una revisión manual en auditoría o un afiliado que evalúa irse. La tabla traduce los reclamos más citados a ese costo.

| Problema del afiliado | Qué se publicó | Costo interno |
| --- | --- | --- |
| Turnos | [Clarín](https://www.clarin.com/sociedad/medicos-dan-turnos-prepagas-recien-octubre-crecen-quejas-gente_0_ouwuOWPHAd.html) recogió testimonios de demoras; la UAS reconoce de 15 a 60 días para un profesional puntual | Consultas repetidas al call center |
| Autorizaciones y medicamentos | Motivo frecuente de reclamo según [MiObraSocial](https://www.miobrasocial.com.ar/blog/reclamos-denuncias-obra-social-prepaga/) (18/07/2026); SanCor Salud habló de "procesos manuales y no trazables" ([COSSPRA](https://www.cosspra.com.ar/modelos-predictivos-en-auditorias-la-clave-esta-en-la-transformacion/)) | Auditoría manual y tiempos de espera |
| Reintegros, cartilla y facturación | Motivos de reclamo recurrentes, sin cifra pública | Mesa de entrada y teléfono |
| Bajas y cambio de plan | 57,6% bajó de plan o lo evaluó y 49,5% ve alta la probabilidad de irse (MiObraSocial, abril a junio de 2026, vía [TN, 02/08/2026](https://tn.com.ar/sociedad/2026/08/02/prepagas-por-el-aumento-de-las-cuotas-casi-seis-de-cada-diez-afiliados-ya-bajaron-el-plan-o-evaluaron-hacerlo/)) | Retención y costo de adquisición |

El dato de bajas tiene un contrapeso: la Superintendencia de Servicios de Salud informó más de 370.000 afiliados directos nuevos desde diciembre de 2023 ([TN, 03/09/2026](https://tn.com.ar/economia/2026/09/03/el-gobierno-nego-una-caida-de-afiliados-a-las-prepagas-y-aseguro-que-se-sumaron-370000-personas-al-sistema-privado-de-salud/)). Además, el motivo que declara la encuesta es el precio. La automatización ataca el costo de atender y la fricción del trámite; sobre la decisión de precio no hay evidencia de que cambie algo.

## Qué automatizar primero

El orden que conviene seguir va de lo más repetitivo y menos riesgoso a lo que exige más integración y más control. Este orden es un criterio de Data Voices basado en frecuencia del problema, integración necesaria y riesgo clínico; no es una medición.

| # | Proceso | Impacto en el afiliado | Facilidad | Qué hace falta | Antecedente en Argentina |
| --- | --- | --- | --- | --- | --- |
| 1 | Consultas frecuentes por WhatsApp | Alto | Alta | Base de conocimiento, estado de trámites, derivación a persona | Swiss Medical, Prevención Salud, Omint |
| 2 | Cartilla en lenguaje natural | Alto | Alta | Cartilla actualizada y accesible por API | Medifé |
| 3 | Reintegros | Alto | Media | Validación de comprobantes y reglas de cobertura | Swiss Medical, Prevención Salud |
| 4 | Autorizaciones con preanálisis | Alto | Media | Reglas de cobertura, historial y auditor humano | Gestión de autorizaciones: Prevención Salud · Repetición de órdenes: Omint · Asistente LLM para auditores: SanCor Salud ([COSSPRA](https://www.cosspra.com.ar/modelos-predictivos-en-auditorias-la-clave-esta-en-la-transformacion/)) |
| 5 | Riesgo de baja y retención | Medio | Baja | Datos de uso, reclamos y facturación unificados | Sin caso público verificado |
| 6 | Fraude y auditoría de prestadores | Bajo en lo visible | Baja | Datos de prestaciones y facturación de prestadores | SanCor Salud, modelos predictivos para detectar fraudes en facturación ([COSSPRA](https://www.cosspra.com.ar/modelos-predictivos-en-auditorias-la-clave-esta-en-la-transformacion/)) |

### Consultas frecuentes por WhatsApp

Un asistente responde estado de trámites, facturas y requisitos desde la base de conocimiento de la prepaga y deriva a una persona cuando la consulta lo pide. Es el punto de entrada más directo porque el afiliado ya usa ese canal. Un [asistente de IA para WhatsApp](/cecilia) resuelve la parte conversacional; la integración con los sistemas define cuánto puede responder sin derivar, y es lo que separa a un [agente de IA de un chatbot](https://datavoices.com.ar/blog/agente-de-ia-vs-chatbot).

### Cartilla en lenguaje natural

El afiliado pregunta "traumatólogo cerca de casa que atienda mi plan" y el sistema consulta la cartilla vigente. Funciona solo si la cartilla está actualizada y expuesta por API: el asistente no corrige datos desactualizados, los repite.

### Reintegros

El afiliado envía el comprobante, el sistema lo lee, verifica datos contra las reglas del plan y arma el expediente. La persona de la mesa de entrada pasa de cargar datos a revisar excepciones.

### Autorizaciones con preanálisis

El sistema prepara la autorización: verifica cobertura, documentación y antecedentes, y deja un resumen para el auditor. La decisión queda en manos del auditor médico. Es el paso donde más importa el registro de quién decidió qué.

### Riesgo de baja y retención

Con datos de uso, reclamos y facturación en un mismo lugar, un modelo puede marcar afiliados con señales de baja para que el equipo comercial actúe antes. Requiere datos unificados, que muchas prepagas todavía no tienen. Por eso queda más abajo, y ahí entra el trabajo de [IA sobre tus datos](/servicios/ia-sobre-datos).

### Fraude y auditoría de prestadores

Detectar patrones anómalos en prestaciones y facturación de prestadores tiene impacto económico, pero el afiliado casi no lo ve y exige datos históricos limpios. Conviene encararlo cuando los procesos anteriores ya ordenaron la información.

## Qué ya hicieron las prepagas en Argentina

Las prepagas argentinas ya automatizaron consultas, reintegros, autorizaciones y cartilla, y en casi todos los casos lo hicieron sobre canales y sistemas que ya tenían. Estos son los casos públicos, con fuente y fecha:

- **Swiss Medical, Swity.** Atención por WhatsApp las 24 horas ([blog de Swiss Medical, 02/10/2024](https://blog.swissmedical.com.ar/swity-tu-asistente-virtual)) y carga inteligente de comprobantes de reintegro, que lee automáticamente los datos de la factura en web y app ([blog de Swiss Medical, 22/09/2025](https://blog.swissmedical.com.ar/gestionar-tus-reintegros-es-mas-simple-y-rapido)).
- **Prevención Salud, Previ.** Autorizaciones, reintegros, facturas y token. Fuente: [revista Mercado, 28/01/2026](https://mercado.com.ar/ruta-digital/prevencion-salud-amplia-previ-su-chatbot-con-nuevas-gestiones-para-afiliados/).
- **Omint.** WhatsApp 24/7 con un agente que accede a sus sistemas, y repetición de órdenes con IA y RPA. Según declaró la empresa en un evento, el objetivo es "simplificar el acceso a un 20 por ciento de los casos con soluciones 7 x 24". Fuente: [SomosPymes, 16/04/2026](https://www.somospymes.com.ar/tecnologia/automatizacion-e-inteligencia-artificial-los-negocios-n5402650).
- **Medifé.** Agente conversacional de cartilla para más de 300.000 afiliados, integrado por MCP. Su CIO describió el paso "de un modelo monolítico a uno de microservicios". Fuente: [revista Mercado](https://wp.mercado.com.ar/ruta-digital/medife-incorpora-un-agente-de-ia-conversacional-para-consultas-de-cartilla-medica/), fecha no publicada.
- **Medicus, Chengo.** Cotizador de planes con IA para el onboarding comercial. Fuente: [Urgente24, 20/12/2024](https://urgente24.com/omni/medicus-presenta-chengo-el-chatbot-que-revoluciona-la-atencion-al-asociado-n592364).
- **Planes HI (Hospital Italiano de Córdoba), TANI.** Asistente por WhatsApp. Fuente: [Hospital Italiano](https://www.hospital-italiano.org.ar/tani-asistente-virtual/), 23/08/2022.
- **Hospital Italiano de Buenos Aires, TANA.** IA propia para auditoría y gestión, desarrollada así por gobernanza de datos. Fuente: [Innova, octubre de 2025](https://www1.hospitalitaliano.org.ar/landing/innova-salud-digital/sites/default/files/2025-10/INNOVA%20OCTUBRE%202025.pdf).
- **SanCor Salud, Sandy.** Asistente por WhatsApp que registró 133.550 gestiones en 2020/21. Fuente: [Reporte de RSE de SanCor Salud 2020/2021](https://repo.sancorsalud.com.ar/webinstitucional/reportes/Reporte_de_RSE_SanCor_Salud_2020_2021/53.html).
- **Avalian, Ava.** Asistente interno para colaboradores, con "hasta 10% menos tiempo" según la empresa. Fuente: [Talento y Empresa, 17/11/2025](https://www.talentoyempresa.com.ar/article/avalian-ia-en-avalian-el-cambio-ya-empezo).

El patrón se repite: primero el canal del afiliado o un proceso interno acotado, conectado a los sistemas existentes.

## Datos de salud y regulación: qué tenés que cuidar

Los datos de salud son datos sensibles por ley en Argentina, y cualquier proyecto de IA en una prepaga tiene que diseñarse desde ese punto. Lo que sigue cita el texto de las normas y no reemplaza el asesoramiento legal de tu equipo.

La [Ley 26.529 de Derechos del Paciente](https://servicios.infoleg.gob.ar/infolegInternet/anexos/160000-164999/160432/norma.htm) establece:

- Art. 2, incisos c y d: el derecho a la intimidad y a la confidencialidad.
- Art. 4: la información a terceros solo con autorización del paciente.
- Art. 13: la historia clínica informatizada con accesos restringidos.
- Art. 18: la inviolabilidad de la historia clínica.

La [Ley 25.326 de Protección de Datos Personales](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm) establece:

- Art. 2: la información de salud es un dato sensible.
- Art. 7: nadie puede ser obligado a proporcionar datos sensibles, y su tratamiento está restringido.
- Art. 8: los establecimientos y profesionales de salud pueden tratar estos datos respetando el secreto profesional.
- Art. 9: el responsable debe adoptar medidas técnicas y organizativas de seguridad y confidencialidad.

La Agencia de Acceso a la Información Pública publicó en 2025 una [Guía para una IA responsable](https://www.argentina.gob.ar/sites/default/files/guia_ai-final-2025.pdf) que recomienda evaluación de impacto, minimización de datos y explicabilidad.

El caso OSDE muestra dónde está el límite. Su búsqueda con IA en salud mental recibió críticas de la Federación de Psicólogos de la República Argentina ([Realpolitik, 23/05/2026](https://realpolitik.com.ar/nota/72449/osde-presento-polemica-herramienta-con-ia-para-derivar-pacientes-en-salud-mental/); [Saber en Salud, 26/05/2026](https://www.saberensalud.com.ar/osde-lleva-la-ia-a-salud-mental-y-abre-controversia/)). La lección es operativa: lo administrativo se automatiza, lo clínico queda con profesionales, y siempre tiene que haber derivación a una persona.

## Cómo empezar sin reemplazar tus sistemas

Se puede empezar sin reemplazar sistemas, porque los casos públicos se apoyaron en APIs existentes. Medifé integró su agente por MCP sobre sus APIs, y Omint habló de sumarla sin cambiar los procesos de la compañía. Un camino ordenado tiene cinco pasos:

1. Elegir uno o dos procesos de la tabla de prioridades.
2. Medir la línea de base: volumen de consultas, tiempos de resolución y derivaciones actuales.
3. Relevar qué sistemas exponen datos por API y cuáles habría que conectar.
4. Definir reglas de derivación y auditoría humana: cuándo responde el sistema y cuándo una persona.
5. Lanzar un [piloto acotado](https://datavoices.com.ar/blog/por-que-fallan-los-proyectos-de-ia) y medir contra la línea de base.

Si necesitás un equipo que diseñe y construya estos [asistentes de IA](/servicios/asistentes-ia), o primero ordenar prioridades con [consultoría de IA](/servicios/consultoria) (con estos [criterios para elegir una consultora de inteligencia artificial](https://datavoices.com.ar/blog/como-elegir-consultora-inteligencia-artificial)), el punto de partida es el mismo: un proceso concreto y una medición antes y después.

## Preguntas frecuentes

### ¿Qué procesos de una prepaga conviene automatizar primero?

Conviene empezar por las consultas repetitivas del afiliado, como estado de trámites, facturas y cartilla, porque son de alto volumen y bajo riesgo clínico. Después siguen reintegros y autorizaciones con auditoría humana. Retención y fraude quedan para más adelante porque necesitan datos unificados y más integración con los sistemas de la prepaga.

### ¿Cuánto cuesta implementar inteligencia artificial en una prepaga?

El costo depende de cuatro factores: cuántas integraciones con sistemas hacen falta, qué canales se atienden, qué volumen de consultas se procesa y qué mantenimiento requiere la solución en el tiempo. Un asistente de consultas frecuentes integrado a pocos sistemas requiere menos trabajo que un preanálisis de autorizaciones conectado a historial y reglas de cobertura.

### ¿Qué retorno se puede esperar?

No hay datos públicos de retorno en pesos para prepagas argentinas. Hay referencias de volumen: Omint declaró en un evento el objetivo de simplificar el acceso a un 20 por ciento de los casos con soluciones 7 x 24, y SanCor Salud reportó 133.550 gestiones de su asistente en 2020/21. El retorno real se mide contra la línea de base propia.

### ¿Qué dice la ley sobre usar datos de salud con IA?

La Ley 25.326 define la información de salud como dato sensible y exige medidas de seguridad y confidencialidad. La Ley 26.529 protege la intimidad del paciente y limita la información a terceros sin su autorización. La guía de IA responsable de la AAIP de 2025 suma evaluación de impacto, minimización de datos y explicabilidad.

### ¿Qué riesgos tiene la IA en salud?

El riesgo principal es que un sistema pensado para lo administrativo termine tomando decisiones clínicas. El caso de la búsqueda con IA de OSDE en salud mental, criticada por la Federación de Psicólogos en mayo de 2026, lo muestra. Por eso lo clínico queda con profesionales y cada flujo necesita derivación a una persona y registro de decisiones.

### ¿Conviene empezar por el canal del afiliado o por procesos internos?

Las dos opciones tienen antecedentes en Argentina. Medifé empezó por el afiliado con un agente de cartilla, mientras que Avalian y el Hospital Italiano de Buenos Aires tienen usos internos de colaboradores, auditoría y gestión. El canal del afiliado tiene más impacto visible; lo interno permite aprender con menos exposición y más control de los datos.

### ¿Hay que reemplazar los sistemas actuales?

En los casos publicados, las prepagas sumaron IA sobre los sistemas que ya tenían. Medifé integró su agente conversacional por MCP sobre las APIs que ya tenía, y Omint planteó sumar IA sin tener que cambiar los procesos existentes. Lo necesario es que los sistemas expongan datos de forma segura; si no lo hacen, ese trabajo de integración es el primer paso del proyecto.

### ¿Desarrollo propio o proveedor?

Depende de la gobernanza de datos y de la capacidad técnica interna. El Hospital Italiano de Buenos Aires desarrolló TANA con IA propia por gobernanza de datos, y Premedic lanzó Médico IA en alianza externa: un chat de orientación que, cuando hace falta, deriva a una videoconsulta con un médico, según Mercado (04/08/2026) y el sitio de Premedic (31/07/2026). Lo importante es definir quién controla los datos, quién mantiene el sistema y cómo se audita cada decisión automatizada.

## Por dónde arrancar en tu prepaga

Si tu call center está saturado de consultas repetitivas, empezá por ahí. Si tus datos todavía no están integrados, ese es el primer proyecto antes de pensar en retención o fraude.

[Pedí un diagnóstico gratuito](/contacto)
