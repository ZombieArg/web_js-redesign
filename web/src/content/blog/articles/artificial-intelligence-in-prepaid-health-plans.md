AI in Argentine prepaid health plans has moved past isolated tests: several Argentine companies have launched assistants, automated reimbursements or connected agents to their systems. For decision-makers, the open questions about AI for health plans are which process to start with, what it needs from current systems and which legal limits apply. This guide works through those three questions with an explicit criterion, public cases with source and date, and the text of the applicable laws.

It starts with the cost that member requests generate today, moves on to the order of priorities and ends with the steps to start with the systems you already have.

## What members face today and what it costs the health plan

Every request a member can't resolve alone turns into an internal cost: one more call to the call center, a manual review by the medical audit team or a member who considers leaving. The table translates the most frequently cited complaints into that cost.

| Member problem | What was published | Internal cost |
| --- | --- | --- |
| Appointments | [Clarín](https://www.clarin.com/sociedad/medicos-dan-turnos-prepagas-recien-octubre-crecen-quejas-gente_0_ouwuOWPHAd.html) gathered testimonies about delays; the UAS acknowledges 15 to 60 days for a specific specialist | Repeated calls to the call center |
| Authorizations and medication | A frequent reason for complaints according to [MiObraSocial](https://www.miobrasocial.com.ar/blog/reclamos-denuncias-obra-social-prepaga/) (Jul 18, 2026); SanCor Salud spoke of “manual, non-traceable processes” ([COSSPRA](https://www.cosspra.com.ar/modelos-predictivos-en-auditorias-la-clave-esta-en-la-transformacion/)) | Manual audit and waiting times |
| Reimbursements, provider directory and billing | Recurring reasons for complaints, with no public figure | Front desk and phone |
| Cancellations and plan changes | 57.6% downgraded their plan or considered it, and 49.5% see a high probability of leaving (MiObraSocial, April to June 2026, via [TN, Aug 2, 2026](https://tn.com.ar/sociedad/2026/08/02/prepagas-por-el-aumento-de-las-cuotas-casi-seis-de-cada-diez-afiliados-ya-bajaron-el-plan-o-evaluaron-hacerlo/)) | Retention and acquisition cost |

The cancellation figure has a counterweight: the Superintendencia de Servicios de Salud, the national health services regulator, reported more than 370,000 new direct members since December 2023 ([TN, Sep 3, 2026](https://tn.com.ar/economia/2026/09/03/el-gobierno-nego-una-caida-de-afiliados-a-las-prepagas-y-aseguro-que-se-sumaron-370000-personas-al-sistema-privado-de-salud/)). The survey also gives price as the reason members state. Automation targets the cost of service and the friction of each request; there is no evidence that it changes the decision on price.

## What to automate first

The recommended order goes from the most repetitive and least risky to what requires more integration and more control. This order is a Data Voices criterion based on how frequent the problem is, the integration required and clinical risk. It is not a measurement.

| # | Process | Impact on members | Ease | What it takes | Precedent in Argentina |
| --- | --- | --- | --- | --- | --- |
| 1 | Frequent member questions on WhatsApp | High | High | Knowledge base, request status, handoff to a person | Swiss Medical, Prevención Salud, Omint |
| 2 | Provider directory in natural language | High | High | Up-to-date directory accessible via API | Medifé |
| 3 | Reimbursements | High | Medium | Receipt validation and coverage rules | Swiss Medical, Prevención Salud |
| 4 | Authorizations with pre-analysis | High | Medium | Coverage rules, history and a human auditor | Authorization management: Prevención Salud · Repeat orders: Omint · LLM assistant for auditors: SanCor Salud ([COSSPRA](https://www.cosspra.com.ar/modelos-predictivos-en-auditorias-la-clave-esta-en-la-transformacion/)) |
| 5 | Churn risk and retention | Medium | Low | Unified usage, complaint and billing data | No verified public case |
| 6 | Fraud and provider audit | Low in what members see | Low | Provider service and billing data | SanCor Salud, predictive models to detect billing fraud ([COSSPRA](https://www.cosspra.com.ar/modelos-predictivos-en-auditorias-la-clave-esta-en-la-transformacion/)) |

### Frequent member questions on WhatsApp

An assistant answers questions about request status, invoices and requirements from the health plan's knowledge base and hands off to a person when the query calls for it. It's the most direct entry point because members already use that channel. A [WhatsApp AI assistant](/en/cecilia) handles the conversational part. Integration with the systems determines how much it can answer without handing off, and that is what separates an [AI agent from a chatbot](/en/blog/ai-agent-vs-chatbot).

### Provider directory in natural language

The member asks for “an orthopedist near home who takes my plan,” and the system queries the current provider directory. It only works if the directory is up to date and exposed via API, because the assistant repeats whatever data it finds, outdated or not.

### Reimbursements

The member sends the receipt, the system reads it, checks the data against the plan's rules and builds the file. Front-desk staff move from entering data to reviewing exceptions.

### Authorizations with pre-analysis

The system prepares the authorization: it checks coverage, documentation and history, and leaves a summary for the auditor. The decision stays with the medical auditor. This is the step where the record of who decided what matters most.

### Churn risk and retention

With usage, complaint and billing data in one place, a model can flag members showing signs of leaving so the sales team can act earlier. It requires unified data, which many health plans don't have yet. That's why it sits lower on the list, and it's where [AI on your data](/en/servicios/ia-sobre-datos) comes in.

### Fraud and provider audit

Detecting anomalous patterns in provider services and billing has economic impact, but members barely see it, and it requires clean historical data. Take it on once the earlier processes have put the information in order.

## What prepaid health plans in Argentina have already done

Argentine prepaid health plans have already automated member questions, reimbursements, authorizations and provider directories, and in almost every case they did it on channels and systems they already had. These are the public cases, with source and date:

- **Swiss Medical, Swity.** 24-hour WhatsApp support ([Swiss Medical blog, Oct 2, 2024](https://blog.swissmedical.com.ar/swity-tu-asistente-virtual)) and smart upload of reimbursement receipts, which automatically reads the invoice data on the web and in the app ([Swiss Medical blog, Sep 22, 2025](https://blog.swissmedical.com.ar/gestionar-tus-reintegros-es-mas-simple-y-rapido)).
- **Prevención Salud, Previ.** Authorizations, reimbursements, invoices and token. Source: [Mercado magazine, Jan 28, 2026](https://mercado.com.ar/ruta-digital/prevencion-salud-amplia-previ-su-chatbot-con-nuevas-gestiones-para-afiliados/).
- **Omint.** 24/7 WhatsApp with an agent that accesses its systems, and repeat orders with AI and RPA. According to the company at an event, the goal is “to simplify access for 20 percent of cases with 24/7 solutions.” Source: [SomosPymes, Apr 16, 2026](https://www.somospymes.com.ar/tecnologia/automatizacion-e-inteligencia-artificial-los-negocios-n5402650).
- **Medifé.** Conversational provider-directory agent for more than 300,000 members, integrated via MCP. Its CIO described the move “from a monolithic model to a microservices one.” Source: [Mercado magazine](https://wp.mercado.com.ar/ruta-digital/medife-incorpora-un-agente-de-ia-conversacional-para-consultas-de-cartilla-medica/), date not published.
- **Medicus, Chengo.** AI plan quoting tool for sales onboarding. Source: [Urgente24, Dec 20, 2024](https://urgente24.com/omni/medicus-presenta-chengo-el-chatbot-que-revoluciona-la-atencion-al-asociado-n592364).
- **Planes HI (Hospital Italiano de Córdoba), TANI.** WhatsApp assistant. Source: [Hospital Italiano](https://www.hospital-italiano.org.ar/tani-asistente-virtual/), Aug 23, 2022.
- **Hospital Italiano de Buenos Aires, TANA.** In-house AI for audit and management, built that way for data governance reasons. Source: [Innova, October 2025](https://www1.hospitalitaliano.org.ar/landing/innova-salud-digital/sites/default/files/2025-10/INNOVA%20OCTUBRE%202025.pdf).
- **SanCor Salud, Sandy.** WhatsApp assistant that logged 133,550 transactions in 2020/21. Source: [SanCor Salud CSR Report 2020/2021](https://repo.sancorsalud.com.ar/webinstitucional/reportes/Reporte_de_RSE_SanCor_Salud_2020_2021/53.html).
- **Avalian, Ava.** Internal assistant for employees, with “up to 10% less time,” according to the company. Source: [Talento y Empresa, Nov 17, 2025](https://www.talentoyempresa.com.ar/article/avalian-ia-en-avalian-el-cambio-ya-empezo).

The pattern repeats: first the member channel or a narrow internal process, connected to existing systems.

## Health data and regulation: what you need to protect

Health data is sensitive data under Argentine law, and any AI project in a prepaid health plan has to be designed from that starting point. What follows quotes the text of the laws and does not replace your team's legal advice.

The [Patients' Rights Law 26.529](https://servicios.infoleg.gob.ar/infolegInternet/anexos/160000-164999/160432/norma.htm) (Ley 26.529 de Derechos del Paciente) establishes:

- Art. 2, sections c and d: the right to privacy and confidentiality.
- Art. 4: information may be shared with third parties only with the patient's authorization.
- Art. 13: computerized medical records with restricted access.
- Art. 18: the inviolability of the medical record.

The [Personal Data Protection Law 25.326](https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm) (Ley 25.326 de Protección de Datos Personales) establishes:

- Art. 2: health information is sensitive data.
- Art. 7: no one can be compelled to provide sensitive data, and its processing is restricted.
- Art. 8: healthcare institutions and professionals may process this data while respecting professional secrecy.
- Art. 9: the data controller must adopt technical and organizational security and confidentiality measures.

In 2025, Argentina's Agency for Access to Public Information (AAIP) published a [Guide for responsible AI](https://www.argentina.gob.ar/sites/default/files/guia_ai-final-2025.pdf) that recommends impact assessment, data minimization and explainability.

The OSDE case shows where the limit is. Its AI search tool for mental health was criticized by the Federation of Psychologists of the Argentine Republic ([Realpolitik, May 23, 2026](https://realpolitik.com.ar/nota/72449/osde-presento-polemica-herramienta-con-ia-para-derivar-pacientes-en-salud-mental/); [Saber en Salud, May 26, 2026](https://www.saberensalud.com.ar/osde-lleva-la-ia-a-salud-mental-y-abre-controversia/)). The lesson is operational: administrative work gets automated, clinical work stays with professionals, and there always has to be a handoff to a person.

## How to start without replacing your systems

You can start without replacing systems, because the public cases relied on existing APIs. Medifé integrated its agent via MCP on top of its APIs, and Omint talked about adding AI without changing the company's processes. An orderly path has five steps:

1. Choose one or two processes from the priority table.
2. Measure the baseline: query volume, resolution times and current handoffs.
3. Map which systems expose data via API and which would need to be connected.
4. Define handoff and human audit rules: when the system answers and when a person does.
5. Launch a [narrow pilot](/en/blog/why-ai-projects-fail) and measure against the baseline.

If you need a team to design and build these [AI assistants](/en/servicios/asistentes-ia), or to first set priorities with [AI consulting](/en/servicios/consultoria) (using these [criteria for choosing an AI consulting firm](/en/blog/how-to-choose-ai-consulting-firm)), the starting point is the same: one concrete process and a before-and-after measurement.

## Frequently asked questions

### Which processes should a prepaid health plan automate first?

Start with repetitive member requests, such as request status, invoices and the provider directory, because they are high volume and low clinical risk. Reimbursements and authorizations with human review come next. Retention and fraud come later, because they need unified data and deeper integration with the health plan's systems.

### What does it cost to implement artificial intelligence in a prepaid health plan?

Cost depends on four factors: how many system integrations are needed, which channels are served, what volume of queries is processed and what maintenance the solution requires over time. An assistant for frequent questions integrated with a few systems takes less work than an authorization pre-analysis connected to history and coverage rules.

### What return can you expect?

There is no public data on return in pesos for Argentine prepaid health plans. There are volume references: Omint stated at an event the goal of simplifying access for 20 percent of cases with 24/7 solutions, and SanCor Salud reported 133,550 transactions through its assistant in 2020/21. Real return is measured against your own baseline.

### What does the law say about using health data with AI?

In Argentina, Law 25.326 defines health information as sensitive data and requires security and confidentiality measures. Law 26.529 protects patient privacy and limits sharing information with third parties without the patient's authorization. The AAIP's 2025 guide to responsible AI adds impact assessment, data minimization and explainability.

### What are the risks of AI in healthcare?

The main risk is that a system designed for administrative work ends up making clinical decisions. The case of OSDE's AI search tool for mental health, criticized by the Federation of Psychologists in May 2026, shows it. That's why clinical work stays with professionals, and every flow needs a handoff to a person and a record of decisions.

### Should you start with the member channel or with internal processes?

Both options have precedents in Argentina. Medifé started with members through a provider-directory agent, while Avalian and Hospital Italiano de Buenos Aires use AI internally for employees, audit and management. The member channel has more visible impact; internal use lets you learn with less exposure and more control over the data.

### Do current systems have to be replaced?

In the published cases, prepaid health plans added AI on top of the systems they already had. Medifé integrated its conversational agent via MCP on its existing APIs, and Omint described adding AI without changing existing processes. Systems need to expose data securely; if they don't, that integration work is the first step of the project.

### Build in-house or hire a vendor?

It depends on data governance and technical capacity. Hospital Italiano de Buenos Aires built TANA in-house for data governance; Premedic launched Médico IA through a partner, an orientation chat that, when needed, hands off to a doctor by video (Mercado, Aug 4, 2026; Premedic, Jul 31, 2026). Define who controls the data, maintains the system and audits each automated decision.

## Where to start in your health plan

If your call center is saturated with repetitive questions, start there. If your data isn't integrated yet, that's the first project, before you think about retention or fraud.

[Get a free diagnostic](/en/contacto)
