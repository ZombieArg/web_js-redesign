AI in insurance already has public cases in Argentina: assistants that take claims, quoting tools for insurance agents (*productores asesores de seguros*, or PAS), photo-based damage validation and fraud detection models. For decision-makers, the question is where to start, what it needs from their systems and what the insurance regulator, the Superintendencia de Seguros de la Nación (SSN), expects.

This guide organizes those decisions with an explicit criterion, Argentine cases with source and date, and the SSN's position quoted directly. It starts with what policyholders complain about and ends with the steps to start without touching the core system.

## What policyholders complain about today and what it costs the insurer

Claim volume explains why every manual step weighs on the insurer: in the second quarter of 2026, 1,030,383 claims were paid, 65.4% of them in motor insurance ([SSN report Q2-2026](https://100seguro.com.ar/wp-content/uploads/2026/09/Informe-SSN-Polizas-y-Siniestros-2T-2026.pdf)). The SSN publishes paid claims, but not complaints by reason. The table summarizes complaints with public evidence and the internal problem they create.

| Policyholder complaint | What was published | Internal problem |
| --- | --- | --- |
| Late payments | The SSN fined Galeno Seguros ARS 28.3 million over 15 complaints of late payments (SSN Res. 255/2026; [100% Seguro, Jun 17, 2026](https://100seguro.com.ar/la-ssn-multo-a-compania-de-seguros-por-demoras-en-el-pago-de-indemnizaciones/)) | Settlement and payment tracked by hand |
| Delayed repairs with no information | A ruling of ARS 31 million over a 16-month delay in repairing a vehicle ([Río Negro Judiciary, Jun 19, 2026](https://comunicacionjudicial.jusrionegro.gov.ar/condenan-a-una-aseguradora-por-demorar-mas-de-un-ano-en-reparar-un-vehiculo/)) and another of ARS 44 million in San Isidro ([Infobae, Oct 2, 2026](https://www.infobae.com/judiciales/2026/10/02/choco-contra-un-camion-y-la-justicia-cuestiono-la-desidia-desinteres-y-desprecio-de-la-aseguradora-confirmaron-una-indemnizacion-millonaria/)). These are individual cases, with no frequency data | Repeated calls and litigation risk |
| Slow claims filing | La Segunda: “It used to take days of emails and calls” ([Cronista, Sep 1, 2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)) | Incomplete file assembled by hand |
| Rejected claims and renewal increases | Reasons the SSN lists on its [inquiries and complaints portal](https://www.argentina.gob.ar/superintendencia-de-seguros/consultas-y-denuncias) and in its [motor insurance FAQ](https://www.argentina.gob.ar/superintendencia-de-seguros/portal-ciudadano/preguntas-frecuentes/automotor), with no figures | Contact center and retention |
| ART (workers' compensation insurers) | 87,553 lawsuits between January and August 2026, with a projection of more than 138,000 for the year ([La Gaceta](https://www.lagaceta.com.ar/nota/1155317/sociedad/pese-reforma-laboral-juicios-riesgos-trabajo-subieron-11porciento-agosto-proyectan-record-para-2026.html), with UART data) | Litigation and legal cost |

The ART figure measures lawsuits, and the repair rulings are individual cases. They help locate where cost is generated; measuring frequency requires each company's own baseline.

## What to automate first

The recommended order goes from policyholders' most repetitive requests to the processes that require more data and more control. This order is a Data Voices criterion based on complaint frequency, integration required and regulatory risk. It is not a measurement.

| # | Policyholder complaint | Internal problem | Automation | Precedent in Argentina |
| --- | --- | --- | --- | --- |
| 1 | Asks for the policy, payment slips or request status and can't get them quickly | Contact center loaded with repetitive requests | WhatsApp self-service connected to the core system, with handoff to a person | La Caja (Letizia), Mercantil Andina (Andi), Galicia Seguros (Laia) |
| 2 | Filing a claim takes days | Incomplete file assembled by hand | Guided claims filing with photos and complete data; triage by type and complexity | La Segunda, La Perseverancia, Sancor Seguros (Cori) |
| 3 | Doesn't know the status of the repair or payment | Repeated calls, risk of complaints to the SSN and of lawsuits | Proactive notices triggered by claims system events | No local precedent found |
| 4 | Slow quotes and renewals through the agent | The agent depends on the insurer to quote and issue | Conversational quoting tool for agents, through to policy issuance | Sancor Seguros, Provincia ART, Galicia Seguros |
| 5 | Settlement takes too long | Manual inspection and assessment | Photo-based damage validation and preliminary assessment, with a person who decides | La Caja, Sancor Seguros, San Cristóbal |
| 6 | The premium goes up | Fraud and investigation cost | Anomaly models and history cross-checks | Federación Patronal, CESVI (industry database) |

### Policyholder self-service

An assistant answers questions about the policy, payment slips and request status using core system data, and hands off to a person when the query calls for it. La Caja reported that 30% of calls were documentation requests and that, by automating them, “we cut the contact center's workload by 30%,” according to the company ([Cronista, Sep 1, 2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)). A [WhatsApp AI assistant](/en/cecilia) handles the conversation. How much it can answer without handing off depends on integration, and that is the [difference between an AI agent and a chatbot](/en/blog/ai-agent-vs-chatbot).

### Guided claims filing and triage

The policyholder enters data and photos in a guided flow, and the file arrives complete. A model then classifies the claim by type and complexity and assigns it. La Perseverancia described automatic classification and prioritization of claims ([Todo Riesgo](https://todoriesgo.com.ar/perseverancia-seguros-conflictos-siniestros/)).

### Proactive status notices

Every change in the claims system (inspection, approval, payment) triggers a notice to the policyholder. We found no published local precedent. This is the point that connects with the rulings over lack of information about repair status.

### Quoting tool for insurance agents

The insurance agent quotes and moves through to policy issuance in a conversational channel, without depending on the insurer for each step. It requires the issuance system to accept writes from that channel, which is why ease is medium.

### Damage validation and preliminary assessment

The system analyzes photos of the damage and prepares a preliminary assessment in simple cases; a person reviews and decides. La Caja said that if the AI validates the damage in the photo, the claim proceeds without an inspection ([Cronista, Sep 1, 2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)). This level requires orderly historical data, which is the work of [AI on your data](/en/servicios/ia-sobre-datos).

### Fraud

Anomaly models cross-check claims against history and industry signals. The available figures come from the industry and aren't comparable with each other. CESVI reported that 21% of 23,200 claims analyzed showed signs of fraud, with data through May 2023 ([Infobae, Jul 7, 2023](https://www.infobae.com/economia/2023/07/07/aseguran-que-los-problemas-con-las-importaciones-aceleraron-el-robo-de-vehiculos-ruedas-y-autopartes/)). The Asociación de Aseguradores Argentinos (Adeaa), through its president, Aldo Álvarez, estimated that about a third of motor claims show some sign of fraud ([La Nación, Mar 15, 2026](https://www.lanacion.com.ar/economia/fraudes-en-siniestros-el-desafio-del-sector-asegurador-nid15032026/)). CESVI also offers an [industry database](https://home.cesvi.com.ar/Page/ViewPage/SistemaSofiaG2).

In ART, La Segunda is testing computer vision for ergonomics ([Cronista, Sep 1, 2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)). It's a test, with no published results yet.

## What Argentine insurers have already done

Argentine insurers already use AI in claims filing, settlement, fraud and the agent channel, and they present these as their own initiatives. These are the public cases, with source and date:

- **Sancor Seguros.** Cori, an AI assistant for filing claims by voice 24 hours a day ([Panorama Asegurador, Aug 25, 2026](https://panoramaasegurador.com/sancor-seguros-presento-a-cori-su-nuevo-asistente-virtual-con-inteligencia-artificial-para-la-gestion-y-denuncia-de-siniestros/)). Preliminary assessments of civil liability and evaluation of low-complexity damage “without prejudice to human control and supervision,” and AI in claims intake coming soon ([Todo Riesgo, Nov 26, 2025](https://todoriesgo.com.ar/sancor-seguros-proactiva-conflictos/)). AI quoting tool for insurance agents on WhatsApp ([Todo Riesgo](https://todoriesgo.com.ar/sancor-seguros-herramienta-ia-cotizacion-productores/)). The company also summarizes its use of AI in its [80th anniversary blog post](https://www.sancorseguros.com.ar/blog/80-aniversario), date not published.
- **La Segunda.** Claims filing on WhatsApp: “It used to take days of emails and calls; now it's resolved in minutes.” Photo-based damage assessment in development and computer vision at its ART ([Cronista, Sep 1, 2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)).
- **La Caja.** Letizia handles service and sells policies; according to the company, the contact center's workload fell 30%. Photo-based damage validation ([Cronista, Sep 1, 2025](https://www.cronista.com/infotechnology/innovacion-it/las-aseguradoras-argentinas-que-usan-ia-para-vender-prevenir-y-resolver-mas-rapido/)).
- **Federación Patronal.** AI for early fraud detection, with its own and third-party models ([Todo Riesgo, Dec 3, 2025](https://todoriesgo.com.ar/federacion-patronal-enfoque-integral/)).
- **Galicia Seguros.** Laia, a generative AI assistant developed with Microsoft and NTT Data for sales, underwriting, service, claims and fraud, with a second phase for the agent channel ([iProfesional, Jun 12, 2024](https://www.iprofesional.com/tecnologia/407870-inteligencia-artificial-galicia-lanza-un-asistente-para-seguros)).
- **San Cristóbal.** AI in vehicle pre-inspection, more than 40,000 a month ([Todo Riesgo](https://todoriesgo.com.ar/san-cristobal-proceso-tercero/), date not published).
- **La Perseverancia.** Automatic classification and prioritization of claims, cost estimation and anomaly detection ([Todo Riesgo](https://todoriesgo.com.ar/perseverancia-seguros-conflictos-siniestros/)).
- **Mercantil Andina.** Andi, an assistant on the web and WhatsApp for policies and payment slips ([official site](https://mercantilandina.com.ar/)).
- **Provincia ART.** AI assistant for insurance agents: contracts, endorsements and account statements ([100% Seguro](https://100seguro.com.ar/provincia-art-lanza-su-nuevo-asistente-virtual-con-inteligencia-artificial-para-pas/)).

The pattern repeats: service and claims filing first, then settlement of simple cases with human supervision, and the insurance agent included in the design.

## What the SSN expects and how to protect data

The SSN has no specific rule on AI, but it has set a supervisory stance, and it sanctions the delays that automation aims to reduce. What follows quotes the sources and does not replace your team's legal advice.

[SSN Resolution 733/2019](https://www.boletinoficial.gob.ar/detalleAviso/primera/213806/20190821) created the Insurance and Insurtech Innovation Roundtable (Mesa de Innovación en Seguros e Insurtechs) and mentions artificial intelligence. It was amended by [SSN Resolution 483/2022](https://www.boletinoficial.gob.ar/detalleAviso/primera/265786/20220706).

Valeria Hirschhorn, of the SSN, defined the regulator's approach: “it is not to prohibit, it is to supervise intelligently.” And she warned: “Adopting AI without adequate governance, without testing, without controls and without clear traceability of decisions is not innovating” ([argentina.gob.ar](https://www.argentina.gob.ar/noticias/la-ssn-participo-de-actuaria)).

The fine on Galeno Seguros shows that the SSN sanctions late payments. Automating deadline tracking reduces that risk, as long as coverage and rejection decisions stay with a person and are recorded.

The [Personal Data Protection Law 25.326](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm) protects policyholder data and defines health information as sensitive data ([AI in prepaid health plans](/en/blog/artificial-intelligence-in-prepaid-health-plans)). In life, personal accident and ART insurance, that data appears in every claim, and the design has to limit which people and which systems can access it.

## How to start without replacing the core system

You can start without replacing the core system, because the published cases rely on channels and integrations built on existing systems. An orderly path has six steps:

1. Choose one or two processes from the priority table.
2. Measure the baseline: call volume, claims filing times and payment times.
3. Map which systems expose policy and claims data via API.
4. Define handoff rules and who decides on coverage and rejections.
5. Launch a [narrow pilot](/en/blog/why-ai-projects-fail) and measure against the baseline.
6. Include the insurance agent from the design stage. Sancor said its solutions should “support and strengthen the relationship” with agents ([Todo Riesgo, Nov 26, 2025](https://todoriesgo.com.ar/sancor-seguros-proactiva-conflictos/)).

If you need a team to design and build these [AI assistants](/en/servicios/asistentes-ia), or to first set priorities with [AI consulting](/en/servicios/consultoria) (using these [criteria for choosing an AI consulting firm](/en/blog/how-to-choose-ai-consulting-firm)), the starting point is the same: one concrete process and a before-and-after measurement.

## Frequently asked questions

### Which processes are Argentine insurers already using AI for?

Public cases cover service and self-service, claims filing, triage, photo-based damage validation, preliminary assessments, quoting for insurance agents and fraud detection. Sancor, La Segunda, La Caja, Galicia Seguros, Federación Patronal, San Cristóbal and La Perseverancia have announced initiatives. An AACS index indicates that 81% invested in AI in the past year.

### How is AI applied in claims?

In filing, triage, inspection, settlement and fraud. Sancor uses AI for preliminary civil liability assessments and low-complexity damage, with human supervision. San Cristóbal applies it to vehicle pre-inspection. La Caja validates damage from photos without an inspection. Federación Patronal uses it to detect fraud early.

### What role does the insurance agent (producer / PAS) play when AI comes in?

The agent remains in charge of advice and gains tools. When it presented Cori, Sancor clarified that automation does not replace its network of insurance agents, who continue to provide direct advice, and it launched an AI quoting tool for agents. Galicia Seguros planned a second phase of Laia for the agent channel.

### What does the regulator (SSN) say about using AI?

The SSN has no specific rule on AI. SSN Resolution 733/2019, amended by Resolution 483/2022, created the Insurance and Insurtech Innovation Roundtable and mentions artificial intelligence. Valeria Hirschhorn, of the SSN, defined its approach as supervising intelligently, with governance, testing, controls and traceability of decisions.

### What are the risks of AI in insurance?

The main ones are decisions without traceability, poorly grounded rejections and misuse of personal data. The SSN warns against adopting AI without governance, testing or controls. Law 25.326 protects policyholder data and treats health information as sensitive data. That's why coverage and rejection decisions stay with a person.

### What does it cost to implement artificial intelligence at an insurer?

Cost depends on four factors: how many integrations with the core system are needed, which channels are served, what volume of queries or claims is processed and what maintenance the solution requires. A self-service assistant with few integrations takes less work than a preliminary assessment connected to history and coverage rules.

### What return can you expect?

There is no public data on return in pesos for Argentine insurers. There are statements from the companies: La Caja reported a 30% drop in contact center workload after automating documentation requests, and La Segunda said claims filing went from days to minutes. Real return is measured against your own baseline.

### Where should an insurer start with AI?

Start with policyholder service and self-service, continue with guided claims filing and then move on to quoting and settlement. The pattern in public cases is to begin with low-complexity processes, with more intensive human supervision at first, and to bring the insurance agent in from the design stage.

## Where to start at your insurer

If your contact center is loaded with policy requests and status questions, start with self-service. If your claims data isn't integrated yet, that's the first project, before you think about settlement or fraud.

[Get a free diagnostic](/en/contacto)
