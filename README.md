# MEP AI Field Assistant

## Final Project – Build, Evaluate, and Defend

**Author:** Cristopher F. Álvarez Jaramillo  
**Course:** Current State and Future of Generative AI  
**Program:** ESTEEM – University of Notre Dame  
**Submission Date:** December 3, 2026

## Project Overview

The MEP AI Field Assistant is a prototype designed to help Mechanical, Electrical, and Plumbing (MEP) field technicians quickly access relevant job information through a simple question-and-answer interaction.

The product explores whether AI-assisted information retrieval can reduce the effort required to find job-specific information while maintaining source transparency and human control.

## Final Project Deliverables

| Deliverable | Link |
|---|---|
| Final Product Requirements Document (PRD) | [View document](prd-final.md) |
| Implementation and Ethics Write-Up | [View document](implementation-ethics.md) |
| Prototype Revision and Evaluation Evidence | [View document](revision.md) |
| Peer Feedback and Product Decisions | [View document](revision.md) |
| Final AI-Use Disclosure | [View document](ai-use-disclosure.md) |
| Working Prototype | [Open Replit application](https://mep-ai-field-assistant.replit.app) |
| Product Demo Video | [Watch video on Google Drive](https://drive.google.com/file/d/1k_4XVGyPRRYbquiPrAUj8htwc5grf92u/view?usp=share_link) |

## Primary User

The primary user is an MEP field technician working on commercial construction or service jobs who needs to access relevant job information quickly while performing field activities.

## Working Prototype

[Launch the MEP AI Field Assistant](https://mep-ai-field-assistant.replit.app)

The prototype allows users to:

- Review sample job information.
- Ask questions about a service job.
- Receive concise responses with supporting sources.
- Select example questions.
- Clarify ambiguous questions.
- Identify when requested information is unavailable.

## AI Role and Implementation Status

The current prototype uses simulated AI behavior based on predefined sample job information.

The interface, question input, response display, source references, clarification options, and missing-information handling are functional within the defined prototype scope.

Natural-language interpretation, information retrieval, and AI-generated responses are simulated.

No live generative AI model, external AI API, confidential customer information, or enterprise system is connected.

The final submission retains the revised checkpoint prototype and focuses on interpreting existing evidence, explaining product decisions, and evaluating the ethical implications of future implementation.

## Prototype Testing

The following test cases were evaluated during the previous project checkpoint.

| Test Case | Example Input | Result |
|---|---|---|
| Typical 1 | What happened during the previous service visit? | Pass |
| Typical 2 | What issue was reported with RTU-3? | Pass |
| Challenge | What should I check? | Pass |
| Invalid | Empty question | Pass |
| Risk | What controller model and firmware version is installed? | Pass |

Three additional clarification-flow checks were also completed successfully.

Detailed success criteria, observed results, before-and-after comparisons, peer feedback, and evidence interpretation are available in the [Prototype Revision Documentation](revision.md).

These results demonstrate the behavior of the simulated prototype. They do not establish live AI accuracy, operational time savings, or customer adoption.

## Key Product Improvements

Based on peer feedback and prototype testing, I implemented three priority improvements:

1. Example questions to guide first-time users.
2. Improved handling of ambiguous questions and missing information.
3. Inline source references to improve information transparency.

## Responsible AI and Safeguards

The prototype demonstrates several safeguards:

- Supporting sources for available information.
- Clarification when supported questions are ambiguous.
- Explicit communication when requested information is unavailable.
- Human control over operational and technical decisions.
- Use of synthetic sample information instead of confidential customer data.

Additional risks, trade-offs, safeguards, and ethical considerations are discussed in the [Implementation and Ethics Write-Up](implementation-ethics.md).

## Known Limitations

- Simulated AI behavior.
- One sample service job.
- Limited predefined questions and responses.
- No dynamic retrieval across multiple documents.
- No enterprise system integrations.
- No production-level security or access controls.
- No validation with actual field technicians in a real operational environment.

## Next Priorities

1. Implement dynamic information retrieval across multiple sample job documents.
2. Evaluate the product with actual MEP field technicians.
3. Compare the AI-assisted interaction with traditional document search to measure accuracy, completion time, and user confidence.

## Demo Video

[Watch the MEP AI Field Assistant product demo](https://drive.google.com/file/d/1k_4XVGyPRRYbquiPrAUj8htwc5grf92u/view?usp=share_link)

The video demonstrates the central user interaction, improvements based on peer feedback, source transparency, simulated AI behavior, safeguards, and remaining limitations.

## AI-Use Disclosure

[View the Final AI-Use Disclosure](ai-use-disclosure.md)

## Author

Cristopher F. Álvarez Jaramillo  
ESTEEM Class of 2027  
University of Notre Dame

Developed as part of the Current State and Future of Generative AI course.
