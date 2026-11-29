# Final Product Requirements Document (PRD)

**Project:** MEP AI Field Assistant  
**Author:** Cristopher F. Álvarez Jaramillo  
**Course:** Current State and Future of Generative AI  
**Program:** ESTEEM – University of Notre Dame  
**Date:** December 3, 2026

## 1. Problem and Primary User

### Problem

Mechanical, Electrical, and Plumbing (MEP) field technicians often need access to job-specific information while performing installation, maintenance, or service activities. However, this information may be distributed across work orders, service records, equipment documentation, project documents, and the knowledge of experienced employees.

Finding the right information can require searching through multiple records or contacting supervisors and other technicians. This creates interruptions, delays, and situations where technicians may need to make decisions with incomplete information.

This problem was identified through my customer discovery activities and my broader research into technology adoption and operational practices within MEP field operations.

### Primary User

The primary user is an MEP field technician working on commercial construction or service jobs who needs to access relevant information quickly while performing field activities.

The technician needs a simple way to retrieve information about previous service visits, equipment, reported issues, and other job-specific details without unnecessarily interrupting the workflow.

### Intended Benefit

The MEP AI Field Assistant aims to reduce the effort required to find and understand relevant job information through a simple question-and-answer interaction.

The central product hypothesis is that a technician could access useful job information more efficiently by asking a natural-language question instead of manually searching through multiple documents or service records.

This potential efficiency improvement remains a hypothesis and has not yet been measured in a real field environment.

## 2. Central User Journey

The prototype focuses on one central user experience: helping a technician move from a job-related question to a useful answer supported by available information.

The user journey consists of the following steps:

1. The technician opens the application and reviews the available job information.
2. The technician enters a question or selects one of the example questions.
3. The technician selects the Ask AI button.
4. The system processes the question using predefined prototype logic.
5. The system displays a concise response and its supporting source when available.
6. If the question is unclear, the system requests clarification and presents options.
7. If the requested information is unavailable, the system explains the limitation and suggests other questions.
8. The technician reviews the information and decides how to use it.

### Example Interaction

**User question:** What happened during the previous service visit?

**System response:** The previous technician reported intermittent communication loss between RTU-3 and the building automation controller. Wiring connections were checked, and further controller diagnostics were recommended.

**Source:** Previous Service Note – October 6, 2026.

The technician remains responsible for reviewing the information and making any operational or technical decisions.

## 3. Features and Implementation Status

The submitted prototype is the revised version developed during the previous project checkpoint. It is intentionally limited to a single sample service job.

| Feature | Status | Description |
|---|---|---|
| Job information interface | Functional | Displays the sample service call, equipment, reported issue, and previous service note. |
| Question input | Functional | Allows users to enter job-related questions. |
| Example questions | Functional | Helps users understand the types of questions supported by the prototype. |
| Answer display | Functional | Displays responses based on predefined prototype logic. |
| Inline source references | Functional | Connects supported answers to the corresponding sample source. |
| Source section | Functional | Identifies the supporting service record when available. |
| Clarification options | Functional | Provides selectable options when a supported ambiguous question is entered. |
| Missing-information handling | Functional | Explains when requested information is unavailable and suggests supported questions. |
| Empty-input validation | Functional | Requests a question when the input is empty. |
| Natural-language interpretation | Simulated | Uses predefined logic rather than a live language model. |
| Information retrieval | Simulated | Represents retrieval from a limited sample information set. |
| AI response generation | Simulated | Uses predefined responses rather than dynamically generated answers. |
| Multiple job records | Planned | Would allow the assistant to work with additional jobs and documents. |
| Enterprise system integration | Planned | Could connect to existing operational and service management systems. |

The interface and supported interactions are functional. However, the intended AI capabilities are simulated and do not use a live generative AI model.

## 4. AI Role and Product Value

### Intended AI Task

The intended role of AI is to understand natural-language questions, identify relevant information from job records, and present concise answers supported by available sources.

Rather than replacing the technician's judgment, the assistant is designed to support information access and reduce unnecessary searching.

### Inputs and Outputs

The intended inputs include:

- Natural-language questions entered by the technician.
- Job-specific information.
- Previous service records.
- Equipment information and relevant technical documentation.

The intended outputs include:

- Concise answers to job-related questions.
- References to supporting information.
- Clarification requests when questions are unclear.
- Clear explanations when information is unavailable.

### Why AI Instead of Traditional Search?

Traditional keyword search can be effective when technicians know the correct terminology or where information is stored. However, field questions may be expressed differently from the language used in technical documentation.

A future AI implementation could interpret these questions, identify relevant information across multiple documents, and summarize the findings in a format that is easier to understand.

Rules, templates, and predefined questions may be sufficient for simple or repetitive tasks. AI could provide additional value when questions vary or relevant information is distributed across multiple sources.

The current prototype demonstrates this intended interaction but does not yet establish that AI performs better than traditional search.

### Human Control

The technician retains control throughout the interaction. The assistant does not automatically modify work orders, equipment settings, or company records.

Its responses are intended to support human decisions, not replace technical expertise or established safety procedures.

## 5. Implementation Overview

The prototype was developed in Replit and its project code and documentation are maintained in GitHub.

The application uses a simple web interface containing one sample service job, a question input, an answer section, and supporting source information.

The current implementation follows this process:

**Sample job information → Technician question → Predefined response logic → Answer, clarification, or missing-information message → Human review**

The simulated response logic determines how the prototype responds to supported questions, ambiguous questions, empty inputs, and requests for unavailable information.

The sample service record was selected and prepared manually. The responses and source references were predefined to represent the intended behavior of a future AI-powered assistant.

No live language model, external AI API, enterprise database, or confidential company information is connected to the submitted prototype.

This approach allowed me to focus on evaluating the central user experience before investing in more complex technical capabilities.

**Working prototype:** [MEP AI Field Assistant](https://mep-ai-field-assistant.replit.app)

## 6. Evidence and Product Decisions

The prototype was evaluated through peer feedback and structured testing during the previous project checkpoint.

The revised prototype successfully completed five defined test cases, including two typical questions, one ambiguous question, one empty input, and one question involving unavailable technical information.

Three additional clarification-flow checks were also completed successfully.

### Finding 1: Users Need Clear Guidance

Peer feedback showed that first-time users were not always sure what types of questions the prototype could answer.

Based on this observation, I added example questions directly to the interface. This decision was intended to make the initial interaction easier without requiring users to read the README before using the product.

### Finding 2: Source Information Supports Trust

Peer reviewers identified the source section as a valuable feature and suggested improving the connection between answers and their supporting information.

I retained the existing source section and added inline references to supported responses. This allows users to identify the source more easily and review the information before relying on it.

### Finding 3: Missing Information Should Not Create a Dead End

The original prototype returned a generic message when users requested information outside its supported scope.

For example, when asked about the controller model and firmware version, the previous version indicated that the question was not part of the MVP.

The revised version explains that the requested information was not found in the available service record and provides alternative questions.

This change addresses both usability and the risk of presenting unsupported technical information.

### Interpretation of the Evidence

The existing evidence supports the feasibility of the proposed user interaction within the defined prototype scope. It also demonstrates that peer feedback informed specific product improvements.

However, the tests were conducted using predefined sample information and simulated AI behavior. They do not establish live model accuracy, actual time savings, customer adoption, or performance across multiple job records.

The potential value of the product in real MEP field operations therefore requires additional evaluation.

### Supporting Documentation

- [Checkpoint Evaluation and Test Results](revision.md)
- [Peer Feedback and Product Decisions](revision.md)
- [Before-and-After Comparison](revision.md)
- [Risk Response and Safeguards](revision.md)

## 7. Limitations and Next Priorities

### Current Limitations

The submitted prototype has the following limitations:

- AI behavior is simulated rather than dynamically generated.
- The application uses only one sample service job.
- Supported questions and responses are limited to predefined scenarios.
- The prototype does not retrieve information from multiple documents.
- No enterprise systems or operational databases are connected.
- The product has not been evaluated in a real field environment with its intended users.
- Production-level security, access controls, and data governance have not been implemented.

The prototype is intended for product experimentation and should not be used as a production technical decision-making tool.

### Next Priorities

If I continued developing the project, my priorities would be:

1. Implement dynamic information retrieval across multiple sample job documents, with answers supported by identifiable sources.
2. Evaluate the assistant with MEP field technicians using realistic service scenarios.
3. Compare the AI-assisted experience with traditional document search to measure information accuracy, completion time, and user confidence.

The most valuable next step would be to determine whether dynamic AI retrieval can provide reliable, source-supported answers across different job records while maintaining the usability and safeguards demonstrated in the current prototype.

## Conclusion

The MEP AI Field Assistant demonstrates a focused approach to improving information access for MEP field technicians.

Throughout the project, I prioritized the central user experience, incorporated peer feedback, evaluated supported interactions, and addressed the risk of unsupported technical responses.

The current prototype provides early evidence that this interaction is worth exploring further. Its main contribution is demonstrating how a field assistant could support technicians through accessible information, transparent sources, and clear communication of limitations.

Further development and testing would be necessary to establish its technical reliability and operational value.

