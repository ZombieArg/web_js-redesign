El mercado de 0 km viene a la baja. Según ACARA, en septiembre de 2026 se patentaron 49.814 vehículos, un 11,4% menos que un año antes ([Automundo, 30/09/2026](https://automundo.com.ar/patentamientos-septiembre-2026-argentina/)). Con menos operaciones, cada lead que entra y cada auto que vuelve al taller pesan más en la rentabilidad.

Al mismo tiempo, los reclamos por planes de ahorro, entregas y posventa llegan a la Justicia, y varios fallos recientes condenan a la concesionaria junto con la fábrica o la administradora. Esta guía es para dueños, gerentes y equipos de sistemas de concesionarias y grupos concesionarios. Ordena qué conviene automatizar primero, muestra qué ya hicieron marcas y concesionarias en Argentina y explica cómo sumarlo sin cambiar tu DMS.

## Qué reclama hoy el cliente y qué le cuesta a la concesionaria

Detrás de cada reclamo del cliente hay un proceso interno que no tiene datos, seguimiento o aviso. Los fallos de los últimos meses muestran que ese costo ya no es solo comercial.

| Reclamo del cliente | Qué muestra la fuente | Problema interno |
| --- | --- | --- |
| La cuota del plan sube y nadie la explica | La Cámara de Apelaciones de la I Circunscripción de Neuquén condenó a una fábrica y a una administradora a pagar $15 M; en 2021 la cuota era un 1.337% más alta que la original ([Poder Judicial de Neuquén, 18/02/2026](https://www.jusneuquen.gov.ar/condenan-a-dos-empresas-por-incrementos-abusivos-de-las-cuotas-de-un-plan-de-ahorro/)) | Consultas de planes que llegan a la concesionaria sin el desglose de la cuota |
| El auto adjudicado no llega | La Unidad Jurisdiccional de Cipolletti condenó en primera instancia a VW Ahorro y a la concesionaria Organización Sur por 244 días de demora ([Poder Judicial de Río Negro, 27/08/2026](https://comunicacionjudicial.jusrionegro.gov.ar/condenaron-a-indemnizar-a-un-cliente-por-una-demora-de-244-dias-en-la-entrega-de-un-auto/)); la sentencia es del 13/08/2026 ([Niño Legal, 13/08/2026](https://ninolegal.com/novedad/volkswagen-plan-ahorro-244-dias-demora-privacion-uso-dano-moral)) | Entregas sin información de estado para el cliente |
| El auto queda parado en el taller | El Juzgado Civil y Comercial n.° 4 de Dolores condenó en 2022 a fábrica y concesionaria por un 0 km parado 22 días ([Infobae, 05/10/2026](https://www.infobae.com/judiciales/2026/10/05/un-0-km-paso-22-dias-parado-en-la-agencia-por-una-manguera-rota-y-la-justicia-multo-a-la-fabrica-y-a-la-concesionaria/)) | Posventa sin aviso de repuestos ni plazos |
| El patentamiento no avanza | En el sistema RUNA la concesionaria carga los datos del 0 km ([Manual RUNA, DNRPA](https://www.dnrpa.gov.ar/portal%5Fdnrpa/runa/Manual_RUNA_07102025.pdf)); en Mendoza hubo demoras con la digitalización ([El Nueve, 09/03/2026](https://noticiero9.elnueve.com/sociedad/digitalizacion-de-tramites-del-automotor-incertidumbre-y-demoras-en-mendoza_20260309/)) | Gestoría manual, sin seguimiento del trámite |
| Consulta y nadie responde | Leads repartidos entre portales, redes, la web y WhatsApp | Leads sin asignación ni seguimiento |

En Cipolletti, la condena solidaria por los 244 días de demora está informada por el [Poder Judicial de Río Negro](https://comunicacionjudicial.jusrionegro.gov.ar/condenaron-a-indemnizar-a-un-cliente-por-una-demora-de-244-dias-en-la-entrega-de-un-auto/) (27/08/2026). Según [Niño Legal](https://ninolegal.com/novedad/volkswagen-plan-ahorro-244-dias-demora-privacion-uso-dano-moral), el juez sostuvo que la concesionaria no ocupa un lugar ajeno al sistema de comercialización, porque interviene desde la incorporación del cliente hasta la entrega. Según la misma fuente, la condena fue de $12,1 M y la sentencia es apelable.

En Córdoba, el Juzgado Civil y Comercial de 49.ª Nominación condenó a Pinerolo S.A. (Montironi) y a FCA S.A. de Ahorro para Fines Determinados a pagar $48,9 M por un vehículo adjudicado que nunca se entregó ([Justicia de Córdoba, 12/03/2026](https://www.justiciacordoba.gob.ar/cargawebweb/_News/NovedadesDetalle.aspx?idNovedad=44150)). Defensa del Consumidor de La Pampa difundió recomendaciones ante la cantidad de reclamos que se registran de manera habitual por planes de ahorro ([El Comercial Pampeano, 23/02/2026](https://elcomercialpampeano.com/2026/02/23/brindan-recomendaciones-ante-la-contratacion-de-planes-de-ahorro-de-vehiculos/)).

## Qué automatizar primero

Este orden es un criterio de Data Voices basado en frecuencia del reclamo, riesgo judicial, integración necesaria y dependencia de terceros; no es una medición.

| # | Reclamo del cliente | Problema interno | Automatización | Antecedente en Argentina |
| --- | --- | --- | --- | --- |
| 1 | Consulta y nadie responde, sobre todo fuera de horario | Leads en canales distintos, sin seguimiento ni asignación | Agente que responde con stock real, precalifica y asigna a la sucursal y al vendedor con el historial en el CRM | Peugeot, LAION (asistente digital con IA que agenda test drives, 21/10/2024) |
| 2 | El auto vuelve tarde al taller o no vuelve | Recontacto de posventa y agenda manuales | Predicción del próximo service con datos del DMS, recordatorio y turno | Sin antecedente local encontrado |
| 3 | No sabe cuándo le entregan ni cómo va el patentamiento | Entregas y gestoría sin información de estado | Avisos proactivos de estado | Sin antecedente local encontrado |
| 4 | No entiende por qué sube la cuota del plan | Consultas de planes que caen en la concesionaria | Asistente que muestra el desglose y deriva el reclamo | Sin antecedente local encontrado |
| 5 | Trámites y documentación lentos | Gestoría manual | Checklist y carga guiada de documentación | Sin antecedente |
| 6 | Garantía que tarda | Reclamos de garantía sin análisis | Validación y documentación de reclamos de garantía | Sin antecedente |

### Atención y calificación de leads

El agente lee el stock disponible, responde precio y disponibilidad, hace las preguntas de calificación que define el equipo comercial y crea o actualiza el lead en el CRM. Después lo asigna a la sucursal y al vendedor según reglas claras, con la conversación completa adjunta. WhatsApp es el canal más habitual, pero la lógica es la misma para la web o los portales. Para ver qué cambia respecto de un bot de respuestas fijas, leé la [diferencia entre un agente de IA y un chatbot](/blog/agente-de-ia-vs-chatbot). Si querés un punto de partida, existe un [asistente de IA para WhatsApp](/cecilia) y otros [asistentes de IA](/servicios/asistentes-ia) que se conectan a tus sistemas.

### Recontacto de posventa y turnos de taller

Con el historial de service y el kilometraje estimado, un modelo calcula cuándo le toca el próximo mantenimiento a cada cliente. El sistema envía el recordatorio, ofrece turnos disponibles y los carga en la agenda del taller. Es [IA sobre tus datos](/servicios/ia-sobre-datos): el valor está en el DMS, no en el mensaje.

### Avisos de estado de entrega y patentamiento

El cliente pregunta porque no sabe en qué etapa está su auto. Un aviso automático cuando la unidad cambia de estado (programada, en tránsito, en documentación, en RUNA) baja las consultas y deja registro de lo informado. Depende de que la fábrica y la administradora compartan esos datos.

### Explicación de la cuota del plan de ahorro

El asistente muestra el desglose de la cuota (valor móvil, cargos y seguro) y deriva el reclamo a una persona cuando el cliente no está de acuerdo. Solo funciona si la administradora expone esos datos a la concesionaria.

### Gestoría y documentación

Una lista de control por operación indica qué documentos faltan y guía la carga. Reduce idas y vueltas antes de la inscripción.

### Reclamos de garantía

La IA ordena la documentación del reclamo, revisa que esté completa antes de enviarla a la fábrica y agrupa fallas que se repiten.

La integración explica por qué conviene empezar por los procesos que tocan tus propios sistemas. En una encuesta de Autologica a gerentes y titulares de concesionarios de Latinoamérica y el Caribe, el 49% nombró la integración con los sistemas que ya usan como principal obstáculo, y entre quienes ya tienen IA funcionando sube al 61% ([AUTO X Arg, 14/09/2026](https://autoxarg.com.ar/2026/09/14/autologica-conclusiones-de-la-primera-encuesta-de-ia-a-gerentes-y-titulares-de-concesionarios/)).

## Qué ya hicieron concesionarias y marcas en Argentina

Los casos públicos en el país están en ventas y en posventa, y casi todos los comunicó la propia marca o la cámara.

- **ACARA.** Sus convenciones regionales 2025 tuvieron como eje «La Inteligencia Artificial aplicada a la venta y la gestión» ([La Nación, 18/09/2025](https://www.lanacion.com.ar/autos/el-negocio-de-los-concesionarios-busca-reinventarse-en-medio-de-la-transformacion-del-mercado-nid18092025/)).
- **Peugeot (Stellantis).** Presentó LAION, un asistente digital con IA disponible las 24 horas que ayuda a conocer el nuevo 2008, agenda test drives en los concesionarios y responde consultas de venta como lo haría un asesor ([Stellantis Media, 21/10/2024](https://www.media.stellantis.com/ar-es/peugeot/press/laion-la-nueva-ia-de-peugeot-argentina2024)).
- **Stellantis.** Lanzó IARA, una embajadora virtual creada con IA para Instagram ([Stellantis Media, 22/08/2025](https://www.media.stellantis.com/ar-es/corporate/press/nace-iara-la-embajadora-virtual-de-stellantis-creada-con-inteligencia-artificial)). Es una acción de marketing y no toca la operación.

Ninguno de estos casos publicó resultados auditados de forma independiente. Por eso esta nota los cuenta como implementaciones y deja afuera las métricas.

## Qué cuidar: integración, datos y responsabilidad

Cuatro temas definen si un proyecto de IA en una concesionaria funciona o queda en una prueba.

- **Integración.** Según la misma encuesta de Autologica en Latinoamérica, un gerente resumió que una herramienta que no entra en el «flujo natural de trabajo» duplica tareas y termina abandonada. Si el agente no escribe en el CRM, el vendedor vuelve a cargar todo.
- **Datos personales.** La [Ley 25.326](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm) rige los datos de tus clientes: DNI, domicilio, financiación y uso del vehículo. En la encuesta regional de Autologica, el 25% mencionó la seguridad y la privacidad de datos como dificultad.
- **Responsabilidad ante el cliente.** Los fallos de Cipolletti (primera instancia, 13/08/2026), Córdoba (49.ª Nominación, publicado el 12/03/2026) y Dolores (2022) muestran que la concesionaria responde junto con la fábrica o la administradora. Informar el estado de un plan, una entrega o una reparación deja registro de lo que se comunicó. Esto no es asesoramiento legal ([inteligencia artificial en seguros](/blog/inteligencia-artificial-en-seguros)).
- **El equipo comercial.** La encuesta de Autologica dice que la IA no se ve como amenaza al empleo en un negocio que sigue siendo muy «humano».

## Cómo empezar sin cambiar tu DMS

Un proyecto bien acotado empieza por los sistemas que ya tenés y por uno o dos procesos.

1. Hacé un inventario de sistemas: CRM, DMS, canales de leads y qué datos expone cada uno por API.
2. Elegí uno o dos procesos de la tabla, en general leads o posventa.
3. Medí la línea de base: leads sin respuesta, turnos tomados y clientes recontactados.
4. Definí reglas de derivación al vendedor y al asesor de servicio.
5. Hacé un [piloto acotado](/blog/por-que-fallan-los-proyectos-de-ia) en una sucursal y medí contra la línea de base.
6. Sumá al equipo comercial y de posventa desde el diseño.

Si necesitás ayuda para ordenar el inventario y el piloto, una [consultoría de IA](/servicios/consultoria) puede hacer ese primer mapa. Antes de contratar, revisá estos [criterios para elegir una consultora de IA](/blog/como-elegir-consultora-inteligencia-artificial).

## Preguntas frecuentes

### ¿Los concesionarios ya están usando IA?

Sí, y la mayoría la ve como prioridad. En la encuesta de Autologica a gerentes y titulares de concesionarios de Latinoamérica y el Caribe, el 95% considera la IA clave para los próximos tres años y el 75% la define como prioridad muy alta. En Argentina hay un caso público de Peugeot.

### ¿En qué áreas conviene aplicarla primero?

En atención y ventas, donde ya se está probando. En la encuesta regional de Autologica, los concesionarios la usan sobre todo en atención al cliente (57%), ventas (53%) y CRM o seguimiento de clientes (52%). Nuestro criterio es empezar por la calificación de leads y por el recontacto de posventa con turnos de taller.

### ¿Cuál es el principal obstáculo?

La integración con los sistemas que ya usa la concesionaria. En la encuesta de Autologica en Latinoamérica la mencionó el 49%, y el 61% entre quienes ya tienen IA funcionando. Después aparecen la capacitación (35%) y el costo (26%). Por eso conviene elegir procesos que lean y escriban en el CRM y el DMS.

### ¿Cuánto cuesta implementar IA en una concesionaria?

Depende de cuatro factores: cuántas integraciones con el CRM y el DMS hacen falta, qué canales se atienden, qué volumen de leads o turnos se procesa y qué mantenimiento requiere la solución. Un agente de leads con stock y CRM requiere menos trabajo que un sistema que combina datos de fábrica, administradora y RUNA.

### ¿Qué retorno se puede esperar?

No hay un benchmark independiente publicado para concesionarias argentinas. En la encuesta regional de Autologica, medir el retorno de inversión aparece como dificultad para el 20%. Lo más sólido es medir tu línea de base antes del piloto, como leads sin respuesta o clientes recontactados, y comparar con los mismos indicadores después.

### ¿La IA reemplaza al vendedor?

No es lo que se observa en el sector. La encuesta de Autologica indica que la IA no se ve como amenaza al empleo en un negocio que sigue siendo muy humano. Por eso conviene sumar al equipo comercial desde el diseño del piloto. La IA atiende y ordena los leads; el vendedor cierra la operación.

### ¿Qué riesgos tiene?

Los principales son la mala integración, el uso indebido de datos personales y respuestas incorrectas sobre planes o entregas. En la encuesta regional de Autologica, el 25% menciona la seguridad y la privacidad de datos. La Ley 25.326 rige esos datos. No hay una norma específica sobre IA para concesionarias.

### ¿Por dónde empezar con IA en una concesionaria?

Por un inventario de sistemas y un solo proceso integrado. En la encuesta de Autologica en Latinoamérica, el 20% dice no saber por dónde empezar. Nuestro criterio es revisar qué expone tu CRM y tu DMS, elegir leads o posventa, medir la línea de base y probar en una sucursal antes de extender.

## Por dónde arrancar en tu concesionaria

Si tus leads quedan sin respuesta, empezá por la atención y la calificación; si el taller tiene horas libres, por el recontacto de posventa. En los dos casos, el primer paso es saber qué datos expone tu DMS.

[Pedí un diagnóstico gratuito](/contacto)
