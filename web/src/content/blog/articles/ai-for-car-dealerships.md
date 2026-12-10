The new-car market is shrinking. According to ACARA, the Argentine dealers' association, 49,814 vehicles were registered in September 2026, 11.4% fewer than a year earlier ([Automundo, Sep 30, 2026](https://automundo.com.ar/patentamientos-septiembre-2026-argentina/)). With fewer deals, every incoming lead and every car that comes back to the service department weighs more on profitability.

At the same time, complaints about auto savings plans, deliveries and after-sales are reaching the courts, and several recent rulings hold the dealership liable together with the manufacturer or the plan administrator. Auto savings plans (*planes de ahorro*) are group schemes in which subscribers pay monthly installments toward a new vehicle. This guide is for owners, managers and IT teams at dealerships and dealer groups. It sets out what to automate first, shows what brands and dealerships in Argentina have already done and explains how to add AI without changing your DMS (dealer management system).

## What customers complain about today and what it costs the dealership

Behind every customer complaint there is an internal process with no data, follow-up or notice. Recent rulings show that this cost is no longer only commercial.

| Customer complaint | What the source shows | Internal problem |
| --- | --- | --- |
| The plan installment goes up and nobody explains why | The Court of Appeals of Neuquén's First Judicial District ordered a manufacturer and a plan administrator to pay ARS 15 million; in 2021 the installment was 1,337% higher than the original ([Neuquén Judiciary, Feb 18, 2026](https://www.jusneuquen.gov.ar/condenan-a-dos-empresas-por-incrementos-abusivos-de-las-cuotas-de-un-plan-de-ahorro/)) | Plan inquiries reach the dealership without the installment breakdown |
| The awarded car doesn't arrive | The Cipolletti Court ruled at first instance against VW Ahorro and the dealership Organización Sur over a 244-day delay ([Río Negro Judiciary, Aug 27, 2026](https://comunicacionjudicial.jusrionegro.gov.ar/condenaron-a-indemnizar-a-un-cliente-por-una-demora-de-244-dias-en-la-entrega-de-un-auto/)); the ruling is dated Aug 13, 2026 ([Niño Legal, Aug 13, 2026](https://ninolegal.com/novedad/volkswagen-plan-ahorro-244-dias-demora-privacion-uso-dano-moral)) | Deliveries with no status information for the customer |
| The car sits idle in the workshop | Civil and Commercial Court No. 4 of Dolores ruled in 2022 against the manufacturer and the dealership over a new car left idle for 22 days ([Infobae, Oct 5, 2026](https://www.infobae.com/judiciales/2026/10/05/un-0-km-paso-22-dias-parado-en-la-agencia-por-una-manguera-rota-y-la-justicia-multo-a-la-fabrica-y-a-la-concesionaria/)) | After-sales with no notice of parts or timelines |
| Registration doesn't move forward | In the RUNA system, the dealership enters the new car's data ([RUNA manual, DNRPA](https://www.dnrpa.gov.ar/portal%5Fdnrpa/runa/Manual_RUNA_07102025.pdf)); in Mendoza there were delays with digitization ([El Nueve, Mar 9, 2026](https://noticiero9.elnueve.com/sociedad/digitalizacion-de-tramites-del-automotor-incertidumbre-y-demoras-en-mendoza_20260309/)) | Manual registration paperwork, with no tracking |
| The customer asks and nobody answers | Leads spread across portals, social media, the website and WhatsApp | Leads with no assignment or follow-up |

In Cipolletti, the joint liability ruling over the 244-day delay was reported by the [Río Negro Judiciary](https://comunicacionjudicial.jusrionegro.gov.ar/condenaron-a-indemnizar-a-un-cliente-por-una-demora-de-244-dias-en-la-entrega-de-un-auto/) (Aug 27, 2026). According to [Niño Legal](https://ninolegal.com/novedad/volkswagen-plan-ahorro-244-dias-demora-privacion-uso-dano-moral), the judge held that the dealership is part of the sales system, because it is involved from the moment the customer signs up until delivery. According to the same source, the award was ARS 12.1 million and the ruling can be appealed.

In Córdoba, the 49th Civil and Commercial Court ordered Pinerolo S.A. (Montironi) and FCA S.A. de Ahorro para Fines Determinados to pay ARS 48.9 million over an awarded vehicle that was never delivered ([Córdoba Judiciary, Mar 12, 2026](https://www.justiciacordoba.gob.ar/cargawebweb/_News/NovedadesDetalle.aspx?idNovedad=44150)). La Pampa's consumer protection office issued recommendations in response to the volume of complaints about savings plans it regularly receives ([El Comercial Pampeano, Feb 23, 2026](https://elcomercialpampeano.com/2026/02/23/brindan-recomendaciones-ante-la-contratacion-de-planes-de-ahorro-de-vehiculos/)).

## What to automate first

This order is a Data Voices criterion based on complaint frequency, litigation risk, integration required and dependence on third parties. It is not a measurement.

| # | Customer complaint | Internal problem | Automation | Precedent in Argentina |
| --- | --- | --- | --- | --- |
| 1 | The customer asks and nobody answers, especially after hours | Leads in different channels, with no follow-up or assignment | Agent that answers with real stock, pre-qualifies and assigns to the branch and salesperson with the history in the CRM | Peugeot, LAION (AI digital assistant that books test drives, Oct 21, 2024) |
| 2 | The car comes back to the workshop late, or not at all | Manual after-sales follow-up and scheduling | Prediction of the next service from DMS data, reminder and appointment | No local precedent found |
| 3 | Doesn't know when the car will be delivered or how registration is going | Deliveries and registration with no status information | Proactive status notices | No local precedent found |
| 4 | Doesn't understand why the plan installment goes up | Plan inquiries that land at the dealership | Assistant that shows the breakdown and routes the complaint | No local precedent found |
| 5 | Slow paperwork and documentation | Manual registration paperwork | Checklist and guided document upload | No precedent |
| 6 | Slow warranty claims | Warranty claims with no analysis | Validation and documentation of warranty claims | No precedent |

### Lead response and qualification

The agent reads available stock, answers price and availability questions, asks the qualification questions the sales team defines and creates or updates the lead in the CRM. It then assigns the lead to the branch and salesperson according to clear rules, with the full conversation attached. WhatsApp is the most common channel, but the logic is the same for the website or portals. To see what changes compared with a fixed-response bot, read the [difference between an AI agent and a chatbot](/en/blog/ai-agent-vs-chatbot). If you want a starting point, there is a [WhatsApp AI assistant](/en/cecilia) and other [AI assistants](/en/servicios/asistentes-ia) that connect to your systems.

### After-sales follow-up and service appointments

With service history and estimated mileage, a model calculates when each customer's next maintenance is due. The system sends the reminder, offers available slots and books them in the workshop schedule. This is [AI on your data](/en/servicios/ia-sobre-datos): the value comes from the DMS data behind the message.

### Delivery and registration status notices

Customers ask because they don't know what stage their car is at. An automatic notice when the unit changes status (scheduled, in transit, in documentation, in RUNA) cuts inquiries and leaves a record of what was communicated. It depends on the manufacturer and the plan administrator sharing that data.

### Explaining the savings plan installment

The assistant shows the installment breakdown (indexed vehicle value, charges and insurance) and routes the complaint to a person when the customer disagrees. It only works if the plan administrator exposes that data to the dealership.

### Registration paperwork and documentation

A checklist for each deal shows which documents are missing and guides the upload. It reduces back-and-forth before registration.

### Warranty claims

AI organizes the claim documentation, checks that it's complete before sending it to the manufacturer and groups recurring faults.

Integration explains why it makes sense to start with the processes that touch your own systems. In an Autologica survey of dealership managers and owners in Latin America and the Caribbean, 49% named integration with the systems they already use as the main obstacle. Among those who already have AI running, the figure rises to 61% ([AUTO X Arg, Sep 14, 2026](https://autoxarg.com.ar/2026/09/14/autologica-conclusiones-de-la-primera-encuesta-de-ia-a-gerentes-y-titulares-de-concesionarios/)).

## What dealerships and brands in Argentina have already done

Public cases in the country are in sales and after-sales, and almost all were announced by the brand itself or by the dealers' association.

- **ACARA.** Its 2025 regional conventions centered on “Artificial Intelligence applied to sales and management” ([La Nación, Sep 18, 2025](https://www.lanacion.com.ar/autos/el-negocio-de-los-concesionarios-busca-reinventarse-en-medio-de-la-transformacion-del-mercado-nid18092025/)).
- **Peugeot (Stellantis).** It introduced LAION, an AI digital assistant available 24 hours a day that helps people get to know the new 2008, books test drives at dealerships and answers sales questions as an advisor would ([Stellantis Media, Oct 21, 2024](https://www.media.stellantis.com/ar-es/peugeot/press/laion-la-nueva-ia-de-peugeot-argentina2024)).
- **Stellantis.** It launched IARA, a virtual ambassador created with AI for Instagram ([Stellantis Media, Aug 22, 2025](https://www.media.stellantis.com/ar-es/corporate/press/nace-iara-la-embajadora-virtual-de-stellantis-creada-con-inteligencia-artificial)). It's a marketing initiative and doesn't touch operations.

None of these cases has published independently audited results. That's why this article presents them as implementations and leaves the metrics out.

## What to watch: integration, data and liability

Four issues decide whether an AI project at a dealership works or stays a test.

- **Integration.** According to the same Autologica survey in Latin America, one manager summed up that a tool that doesn't fit into the “natural workflow” duplicates tasks and ends up abandoned. If the agent doesn't write to the CRM, the salesperson re-enters everything.
- **Personal data.** [Law 25.326](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm) governs your customers' data: national ID, address, financing and vehicle use. In Autologica's regional survey, 25% cited data security and privacy as a difficulty.
- **Liability to the customer.** The rulings in Cipolletti (first instance, Aug 13, 2026), Córdoba (49th Court, published Mar 12, 2026) and Dolores (2022) show that the dealership is liable together with the manufacturer or the plan administrator. Reporting the status of a plan, a delivery or a repair leaves a record of what was communicated. This is not legal advice ([AI in insurance](/en/blog/artificial-intelligence-in-insurance)).
- **The sales team.** The Autologica survey says AI isn't seen as a threat to jobs in a business that is still very “human.”

## How to start without changing your DMS

A well-scoped project starts with the systems you already have and with one or two processes.

1. Take an inventory of systems: CRM, DMS, lead channels and what data each one exposes via API.
2. Choose one or two processes from the table, usually leads or after-sales.
3. Measure the baseline: unanswered leads, appointments booked and customers contacted again.
4. Define handoff rules to the salesperson and the service advisor.
5. Run a [narrow pilot](/en/blog/why-ai-projects-fail) at one branch and measure against the baseline.
6. Bring the sales and after-sales teams in from the design stage.

If you need help organizing the inventory and the pilot, [AI consulting](/en/servicios/consultoria) can draw that first map. Before hiring, review these [criteria for choosing an AI consulting firm](/en/blog/how-to-choose-ai-consulting-firm).

## Frequently asked questions

### Are dealerships already using AI?

Yes, and most see it as a priority. In Autologica's survey of dealership managers and owners in Latin America and the Caribbean, 95% consider AI key for the next three years and 75% call it a very high priority. In Argentina there is one public case, from Peugeot.

### Which areas should you apply it to first?

Customer service and sales, where it's already being tested. In Autologica's regional survey, dealerships use it mainly in customer service (57%), sales (53%) and CRM or customer follow-up (52%). Our criterion is to start with lead qualification and with after-sales follow-up that books service appointments.

### What is the main obstacle?

Integration with the systems the dealership already uses. In Autologica's survey in Latin America, 49% named it, and 61% among those who already have AI running. Training (35%) and cost (26%) come next. That's why it makes sense to choose processes that read from and write to the CRM and the DMS.

### What does it cost to implement AI in a dealership?

It depends on four factors: how many integrations with the CRM and the DMS are needed, which channels are served, what volume of leads or appointments is processed and what maintenance the solution requires. A lead agent with stock and CRM takes less work than a system that combines manufacturer, plan administrator and RUNA data.

### What return can you expect?

There is no published independent benchmark for Argentine dealerships. In Autologica's regional survey, measuring return on investment appears as a difficulty for 20%. The most solid approach is to measure your baseline before the pilot, such as unanswered leads or customers contacted again, and compare the same indicators afterward.

### Does AI replace the salesperson?

The industry isn't seeing that. The Autologica survey indicates that AI isn't seen as a threat to jobs in a business that is still very human. That's why the sales team should take part in the pilot from the design stage. AI handles and organizes leads, and the salesperson closes the deal.

### What are the risks?

The main ones are poor integration, misuse of personal data and wrong answers about plans or deliveries. In Autologica's regional survey, 25% cite data security and privacy. In Argentina, Law 25.326 governs that personal data, and there is no specific regulation on AI for car dealerships.

### Where should a dealership start with AI?

With an inventory of systems and a single integrated process. In Autologica's survey in Latin America, 20% say they don't know where to start. Our criterion is to review what your CRM and DMS expose, choose leads or after-sales, measure the baseline and test at one branch before expanding.

## Where to start at your dealership

If your leads go unanswered, start with lead response and qualification; if the workshop has idle hours, start with after-sales follow-up. In both cases, the first step is knowing what data your DMS exposes.

[Get a free diagnostic](/en/contacto)
