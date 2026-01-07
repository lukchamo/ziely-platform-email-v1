# **Ziely: The AI Architect \- Product Requirements & Launch Strategy**

**Versión:** 1.2 | **Estado:** Aprobado para Desarrollo | **Owner:** CooWeb CEO

## **PARTE 1: PRODUCT REQUIREMENTS DOCUMENT (PRD)**

### **1\. Resumen Ejecutivo**

**Ziely** es un agente de Inteligencia Artificial diseñado para eliminar la fricción en la fase de "Discovery" del desarrollo de software. Vive dentro de los canales de comunicación existentes (Slack, Email) y transforma solicitudes vagas de clientes en Especificaciones Técnicas (PRDs) estructuradas, listas para cotizar y desarrollar.

### **2\. El Problema (The "Why")**

* **Para el Cliente:** No sabe traducir sus necesidades de negocio a lenguaje técnico. Se frustra con formularios largos o reuniones interminables.  
* **Para la Agencia (CooWeb):** Pierde horas valiosas (no facturables) en preventa y levantamiento de requerimientos. Recibe inputs de baja calidad que llevan a retrabajos y scope creep.

### **3\. Objetivos del MVP**

1. **Reducir en un 70%** el tiempo humano dedicado a la fase de definición de requerimientos iniciales.  
2. Generar PRDs con una precisión técnica del **80%** (requiriendo solo ajustes menores por parte del Lead Dev).  
3. Operar 100% dentro de **Slack y Email** (Zero-UI friction).

### **4\. User Personas**

* **El Solicitante (Cliente/Stakeholder):** No técnico. Usa lenguaje de negocio ("Quiero vender más", "El reporte está mal"). Valora la velocidad.  
* **El Arquitecto (CooWeb Lead):** Técnico. Necesita estructura, stack definido y criterios de aceptación claros para poder estimar.

### **5\. Especificaciones Funcionales (Core Features)**

#### **5.1. Módulo de Ingesta (The Listener)**

* **Slack Listener:** El bot debe despertar ante la mención @Ziely o palabras clave en canales privados.  
* **Email Parser:** Procesar correos entrantes a ticket@cooweb.ai. Debe ser capaz de ignorar firmas, disclaimers legales y hilos anteriores irrelevantes.  
* **Context Awareness:** Si el usuario dice "como hicimos en el proyecto anterior", Ziely debe tener capacidad (vía RAG \- Retrieval Augmented Generation) de consultar la base de conocimientos del cliente.

#### **5.2. Motor de Entrevista (The Interviewer \- Genkit Flow)**

* **Lógica de Agente:** No es un formulario estático. Ziely debe decidir dinámicamente qué preguntar basándose en la respuesta anterior.  
* **Clasificación de Intención:**  
  * *Bug Report:* Pide pasos para reproducir, capturas, ambiente.  
  * *New Feature:* Pide objetivo de negocio, user story, criterios de éxito.  
  * *Change Request:* Pide referencia al ticket original.  
* **Límite de Interacción:** Máximo 3 rondas de preguntas para evitar la fatiga del usuario ("Rule of 3").

#### **5.3. "The Critic" (Auto-Review Mode) \- *\[Nuevo \- Inspirado en ChatPRD\]***

* Antes de finalizar el PRD, Ziely ejecuta un pase de "Crítica Constructiva" interna.  
* **Función:** Detecta huecos lógicos que el cliente olvidó.  
  * *Ejemplo:* "Cliente, pediste 'Login con Google', pero no mencionaste si necesitas restringir el acceso solo a correos corporativos. ¿Agrego esa restricción?"

#### **5.4. Generador de Documentos (The Architect)**

* Debe tomar la conversación desestructurada y generar un output en Markdown o PDF con:  
  * **Título del Ticket** (Generado por IA).  
  * **Resumen Ejecutivo.**  
  * **User Stories** (Formato: Como$$rol$$  
    , quiero$$acción$$  
    , para$$beneficio$$  
    ).  
  * **Criterios de Aceptación** (Lista de verificación).  
  * **Stack Sugerido** (Basado en el stack del cliente).  
  * **Esfuerzo Estimado (T-Shirt Sizing)** (Sugerido por IA, validado por humano).

### **6\. Arquitectura Técnica & Stack**

* **Core AI:** Google Genkit (Framework de orquestación).  
* **LLM Principal:** gemini-1.5-pro (Para razonamiento complejo y generación de PRD).  
* **LLM Secundario:** gemini-1.5-flash (Para chat rápido en tiempo real y clasificación).  
* **Backend:** Node.js (TypeScript) en Google Cloud Functions (Serverless).  
* **Database:** Firestore (NoSQL).  
  * Collection: Tenants (Clientes de CooWeb).  
  * Collection: Tickets (Estados: Draft, Interviewing, Review, Approved).  
  * Collection: Messages (Historial de chat para contexto).  
* **Integraciones:** Slack Bolt SDK, SendGrid/Gmail API.

## **PARTE 2: ROADMAP "DE MENOS A MÁS"**

### **Fase 1: Alpha Privada (Dogfooding en CooWeb)**

* **Tiempo estimado:** Semanas 1-3.  
* **Funcionalidad:** Solo Slack. Flujo básico de entrevista.  
* **Objetivo:** Usarlo con el equipo interno de CooWeb para reportar bugs de la propia operación.  
* **Hito de Éxito:** El equipo técnico prefiere usar Ziely a escribir el ticket manual en Jira.

### **Fase 2: Beta Cerrada (Clientes de Confianza)**

* **Tiempo estimado:** Semanas 4-6.  
* **Funcionalidad:** Integración de Email. Soporte de archivos adjuntos (Gemini Vision para leer mockups dibujados a mano).  
* **Feature Adicional:** **Biblioteca de Plantillas.** Ziely detecta si es una "API" o una "App Móvil" y usa una estructura de PRD diferente para cada una.  
* **Objetivo:** Invitar a 3-5 clientes actuales de CooWeb a usarlo.  
* **Hito de Éxito:** Un cliente externo crea un ticket completo sin intervención humana hasta la cotización.

### **Fase 3: Preparación Product Hunt (Polishing)**

* **Tiempo estimado:** Semana 7\.  
* **Funcionalidad:** Landing page de ventas, Dashboard simple para ver tickets (Web), Generación de PDF bonito.  
* **Feature Adicional:** **"Visual Specs" (v0 Integration).** Ziely incluye en el PRD un link a un prototipo básico generado por IA (v0 o similar) basado en el texto. *\[Diferenciador masivo\]*  
* **Objetivo:** Tener el material de marketing listo.

### **Fase 4: Lanzamiento Público (The Launch)**

* **Tiempo estimado:** Semana 8\.  
* **Funcionalidad:** Self-service onboarding (Instalar en Slack con un clic).

## **PARTE 3: ESTRATEGIA DE LANZAMIENTO EN PRODUCT HUNT**

Product Hunt es un juego de momentum. Tienes 24 horas para brillar.

### **Checklist de Hitos para el Lanzamiento**

#### **1\. Preparación de Assets (T-2 Semanas)**

* $$ $$  
  **Video Demo (60s):** Rápido, sin música aburrida. Muestra el problema (caos en slack) y la solución (PRD mágico).  
* $$ $$  
  **Tagline Ganador:** "Your AI Product Manager that lives in Slack."  
* $$ $$  
  **Icono Animado (GIF):** Destaca en el feed de PH.  
* $$ $$  
  **Primer Comentario:** Escrito por ti (CEO), contando la historia personal de CooWeb.

#### **2\. Construcción de Comunidad (T-1 Semana)**

* $$ $$  
  **Teaser en LinkedIn/Twitter:** "Estamos construyendo algo para matar los requerimientos vagos. ¿Quién quiere beta?"  
* $$ $$  
  **Hunter:** Aunque ya no es estrictamente necesario un "Top Hunter", ayuda si consigues a alguien influyente en el nicho B2B/SaaS.

#### **3\. El Día D (Launch Day)**

* **Hora de lanzamiento:** 12:01 AM PST (San Francisco time). Esto te da las 24 horas completas.  
* **War Room:** Tu equipo debe estar despierto respondiendo cada comentario en tiempo real.  
* **Offer:** Ofrece algo especial a la comunidad de PH (ej: "3 meses gratis" o "Setup prioritario").

## **PARTE 4: ANÁLISIS DE COMPETENCIA (CHATPRD vs ZIELY)**

### **El Líder: ChatPRD.ai**

* **Enfoque:** Herramienta para Product Managers. Ayuda a redactar mejor.  
* **Modelo:** B2C / SaaS por asiento.  
* **Fortaleza:** Coaching de producto ("CPO mode").

### **El Retador: Ziely (Nosotros)**

* **Enfoque:** Herramienta para **Agencias y Clientes**. Ayuda a *extraer* requerimientos de no-técnicos.  
* **Modelo:** B2B / Valor Agregado.  
* **Diferenciador Clave:** **La Entrevista Activa.** ChatPRD espera que escribas; Ziely te pregunta hasta entender. Ziely vive en el canal de comunicación (Slack/Email), no en una web app separada.

### **Recomendaciones Finales "Secretas"**

1. **Enfócate en el "Aha\! Moment":** El momento mágico es cuando el usuario ve el PRD generado. Asegúrate de que esa primera versión sea impresionante.  
2. **No vendas IA, vende "Alivio":** A nadie le importa que uses Genkit o Gemini per se. Les importa que ya no tienen que perseguir clientes para entender qué quieren.  
3. **B2B Pricing:** En Product Hunt, captura leads B2B. No pongas un precio barato de $5/mes. Pon "Book Demo" o "Early Access" para filtrar clientes de alto valor como otras agencias.