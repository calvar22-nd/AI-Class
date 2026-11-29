# Final AI-Use Disclosure

**Project:** MEP AI Field Assistant  
**Author:** Cristopher F. Álvarez Jaramillo  
**Course:** Current State and Future of Generative AI  
**Program:** ESTEEM – University of Notre Dame

## 1. Project Ownership and Development Approach

I developed the MEP AI Field Assistant based on my professional experience in technology implementation and my ongoing research on technology adoption and digital transformation in MEP field operations.

My customer discovery activities and understanding of operational environments informed the identification of the problem, the selection of the primary user, and the definition of the proposed solution.

Throughout the project, I established the product requirements, defined the development scope, prioritized functionality, evaluated the results, and made decisions based on the available evidence.

I followed an AI-assisted development approach to support the execution of specific activities while maintaining responsibility for the project's direction, implementation requirements, and final evaluation.

## 2. Tools Used

The following tools supported specific activities during the project:

- **Replit AI:** Technical implementation and coding assistance.
- **ChatGPT:** Support for drafting, organization, language refinement, presentation preparation, and verification.
- **GitHub Copilot:** Occasional repository-related assistance.

These tools supported my development process and did not replace my responsibility for product decisions, evaluation, or final approval.

## 3. Product Definition and Development

### Problem Identification

I identified a specific operational challenge: MEP field technicians often need to access job-related information while performing installation, maintenance, or service activities.

Based on my research and customer discovery activities, I defined the following central product interaction:

**MEP field technician → Job-related question → Relevant information → Source verification**

I selected this interaction because it addresses a practical operational problem and provides a focused starting point for evaluating the proposed product.

### Prototype Development

I established the functional requirements and development boundaries, including:

- A sample commercial service job.
- A simple question-and-answer interface.
- Concise and relevant responses.
- Visible supporting sources.
- Appropriate handling of ambiguous and unsupported questions.
- Human control over technical decisions.

I directed the implementation according to these requirements and evaluated the resulting functionality.

I deliberately maintained a limited development scope to concentrate on the central product hypothesis before introducing more complex technical capabilities.

### Prototype Revision

Following the peer review, I analyzed the feedback and identified three priority improvements:

1. Introduce example questions to guide first-time users.
2. Improve the handling of ambiguous and unsupported questions.
3. Strengthen source transparency through inline references.

I defined the implementation requirements for these improvements and evaluated the revised prototype to confirm that the changes addressed the identified issues.

## 4. Representative Development Prompts

The following prompts demonstrate how I translated my product requirements and development decisions into implementation instructions.

### Prompt 1 — Initial Prototype

> Create a simple single-page web prototype called “MEP AI Field Assistant.” The primary user is an MEP field technician working on a commercial service job. The technician should be able to view a sample service job, ask a job-related question, and receive a simulated AI response with a supporting source. Do not add login, databases, external APIs, or a live AI model.

**Result and application**

This instruction supported the implementation of the initial prototype according to my functional requirements. I reviewed the resulting interface and tested the central interaction.

### Prompt 2 — Prototype Revision

> Revise the existing MEP AI Field Assistant prototype based on peer-review feedback. Add visible example questions, clickable clarification options, improved unsupported-question handling, and inline source references. Preserve the current MVP scope and do not add live AI, databases, authentication, or enterprise integrations.

**Result and application**

This instruction supported the implementation of the improvements I selected after analyzing peer feedback. I subsequently tested the revised functionality and verified its consistency with my product requirements.

### Prompt 3 — Evaluation Structure

> Help organize five distinct test cases for the revised prototype, including two typical cases, one challenge case, one invalid or empty case, and one risk case.

**Result and application**

The resulting structure supported the organization of my evaluation process. I selected the test inputs, defined the expected behavior, executed the tests, and interpreted the observed results.

## 5. Human Judgment and Product Decisions

My development strategy prioritized operational relevance, focused experimentation, and evidence-based decision-making.

One of my main decisions was to avoid expanding the prototype beyond the functionality necessary to evaluate the central user experience.

I considered additional capabilities such as authentication, document uploads, multiple user roles, enterprise integrations, and live AI implementation. However, I determined that these features would introduce unnecessary complexity at this stage without providing stronger evidence about the primary product hypothesis.

I also exercised independent judgment when responding to peer feedback. For example, I decided to retain the dedicated Source section while introducing inline references, improving information traceability without compromising interface clarity.

For the final submission, I decided to retain the revised checkpoint prototype and concentrate on interpreting the existing evidence, explaining the product decisions, and evaluating the practical and ethical implications of future implementation.

These decisions reflect my approach to technology development: identify the operational problem, establish clear requirements, evaluate the proposed solution, and expand its capabilities when justified by evidence.

## 6. Testing and Verification

I conducted a structured evaluation of the prototype using the following scenarios:

- Two typical interaction cases.
- One ambiguous-question case.
- One empty-input case.
- One risk-related case involving unavailable technical information.
- Three additional clarification-flow checks.

I compared the supported responses against the sample service record, reviewed source references, and evaluated how the prototype handled missing information.

All five core test cases and three additional clarification checks met their established success criteria.

I also reviewed the final published prototype and repository documentation, supported by additional verification checks.

I interpreted the results according to the limitations of the current implementation. The evaluation demonstrates that the predefined interactions function as intended, but it does not establish live AI accuracy, operational time savings, or customer adoption.

Detailed results are available in the [Prototype Revision Documentation](revision.md).

## 7. AI Within the Product

### Intended Function

The MEP AI Field Assistant is designed to explore how artificial intelligence could improve access to job-specific information in MEP field operations.

The intended system would interpret natural-language questions, identify relevant information across job documents, and provide concise responses supported by identifiable sources.

### Intended Inputs

- Technician questions.
- Previous service records.
- Equipment information.
- Job documentation.
- Relevant project records.

### Intended Outputs

- Concise job-related answers.
- Supporting information and sources.
- Clarification requests when necessary.
- Clear communication when information is unavailable.

### Human Control

The assistant is intended to support professional judgment rather than replace it.

The technician remains responsible for reviewing the information, verifying the source, and determining whether it is appropriate for operational or technical decisions.

## 8. Current Implementation Status

### Functional Capabilities

The submitted prototype includes:

- A single-page service-job interface.
- Sample job information.
- Question input and example questions.
- Predefined responses.
- Inline source references.
- A dedicated Source section.
- Empty-input validation.
- Ambiguous-question handling.
- Clickable clarification options.
- Missing-information responses.
- Suggested alternative questions.

### Simulated Capabilities

Natural-language interpretation, information retrieval, response generation, and source selection are currently represented through predefined prototype logic.

No live generative AI model, external AI API, confidential customer information, or enterprise operational system is connected to the prototype.

### Future Priorities

Based on my evaluation, the next development priorities are:

1. Implement dynamic information retrieval across multiple job documents.
2. Evaluate the product with actual MEP field technicians.
3. Compare the proposed interaction with traditional information-search methods.
4. Assess information accuracy, source reliability, privacy, and operational performance.

## 9. Final Documentation and Presentation

For the final submission, I consolidated the product requirements, development decisions, peer feedback, evaluation evidence, and lessons learned throughout the semester.

I established the direction of the Final Product Requirements Document and the Implementation and Ethics Write-Up based on my research, project development, evaluation results, and course materials.

For the final presentation, I selected the most relevant findings, defined the central message, and determined how to communicate the product's intended value and current limitations.

AI assistance supported drafting, technical execution, visual preparation, language refinement, and verification activities.

I reviewed the final materials to ensure consistency with my product decisions, evaluation evidence, and entrepreneurial learning.

## 10. Final Statement

The MEP AI Field Assistant represents my approach to identifying operational challenges, developing technology solutions, evaluating product assumptions, and considering the implications of responsible implementation.

My professional experience, customer discovery activities, analytical judgment, and understanding of operational environments established the foundation of this project.

Throughout the development process, I maintained responsibility for product direction, scope, requirements, prioritization, testing, interpretation of results, and final approval.

AI-assisted tools served as execution and development resources within a process that I directed and evaluated.

The final project reflects my product vision, entrepreneurial judgment, and approach to responsible technology adoption.
