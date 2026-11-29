# Implementation and Ethics Write-Up

**Project:** MEP AI Field Assistant  
**Author:** Cristopher F. Álvarez Jaramillo  
**Course:** Current State and Future of Generative AI  
**Program:** ESTEEM – University of Notre Dame  
**Date:** December 3, 2026

## 1. Product Judgment

I selected this problem because it is directly related to my ESTEEM capstone research on technology adoption and digital transformation in MEP field operations. Through my customer discovery activities, I identified that accessing job-specific information can be a challenge for technicians working in the field.

Technicians may need to review previous service records, equipment information, and project documentation or contact experienced colleagues to find the information they need. I wanted to explore whether AI could simplify this process without replacing the technician's experience or decision-making responsibilities.

My initial product concept considered multiple operational roles and a broader range of capabilities. However, I decided to narrow the scope to one primary user: the MEP field technician. I also focused on a single interaction in which the technician asks a question, receives relevant information, and reviews its source.

This decision allowed me to concentrate on the core product assumption instead of developing a complex platform before understanding whether the interaction itself was valuable.

During development, my understanding of the problem changed. Initially, I focused mainly on helping technicians find information faster. However, peer feedback and testing showed that usability, source transparency, and the ability to handle missing information were also important.

As a result, I prioritized three improvements: providing example questions, improving the connection between answers and sources, and helping users continue when their questions were unclear or could not be answered.

I learned that the value of an AI assistant depends not only on its ability to provide information but also on how clearly it communicates what it knows, what it does not know, and how users should interpret its responses.

## 2. Building with AI

I used ChatGPT and Replit AI as supporting tools throughout the development process. ChatGPT helped me organize ideas, review alternatives, structure evaluation activities, and improve project documentation. Replit AI helped accelerate the technical implementation of the interface and supported the development of the prototype's functionality.

The product direction, primary user, scope, intended behavior, and revision priorities were determined through my own project research, interpretation of feedback, and evaluation of the prototype.

One challenge when building with AI is that generating additional functionality can be easier than determining whether that functionality is necessary. During development, I considered broader capabilities such as multiple user roles, document uploads, enterprise integrations, and live AI responses.

I decided not to include these capabilities in the submitted prototype because they would have increased development complexity without directly improving my ability to evaluate the central product assumption.

A concrete example of human judgment was my decision to retain simulated AI behavior rather than introduce a live language model at this stage. Although a live model could have made the prototype more technically advanced, it would also have introduced additional uncertainty regarding response accuracy, data handling, and source selection.

Instead, I used predefined sample information to evaluate the interaction and establish the behavior I would expect from a future AI implementation.

I also reviewed and tested the changes produced during development rather than assuming that generated code or documentation was correct. This included checking supported answers against the sample service record and verifying how the system responded to ambiguous, empty, and unsupported questions.

The experience reinforced that AI can accelerate development, but it does not remove the need for human product judgment, prioritization, and verification.

## 3. Risks and Trade-Offs

### Risk 1: Over-Reliance and Unsupported Technical Information

One of the most significant risks of an AI field assistant is that technicians may rely too heavily on its responses, particularly when those responses appear confident or authoritative.

In MEP field operations, inaccurate technical information could contribute to incorrect maintenance decisions, unnecessary repairs, equipment damage, additional service visits, or safety concerns.

For example, if a technician asks about a controller model or firmware version and the information is not available in the service documentation, a future generative AI model could potentially produce a plausible but incorrect answer.

The people affected could include technicians, supervisors, customers, equipment operators, and other employees responsible for the reliability and safety of building systems.

There is a trade-off between providing fast and convenient answers and ensuring that the information is sufficiently reliable. A system that always provides an answer may appear more useful, but it could introduce greater operational risk.

For this reason, I believe that an AI field assistant should prioritize supported information over the appearance of completeness. Communicating uncertainty and allowing the technician to verify the original source are essential parts of the intended product experience.

### Risk 2: Data Privacy and Confidentiality

A future version of the MEP AI Field Assistant could require access to service records, customer information, equipment documentation, work orders, and internal operational systems.

Some of this information may be confidential or commercially sensitive. Depending on the customer and facility, operational records could also contain information about critical infrastructure or building systems.

If these records were processed or shared without appropriate controls, the product could expose sensitive information to unauthorized individuals or external service providers.

The affected parties could include customers, contractors, employees, and the organizations responsible for managing operational information.

There is an important trade-off between providing the AI assistant with enough information to be useful and limiting its access to information that it does not need.

For the current prototype, I used synthetic sample information and avoided connecting real customer records or enterprise systems. This allowed me to demonstrate the intended functionality without exposing confidential operational information.

A future implementation would require appropriate access controls, data governance, retention policies, and a clear understanding of how external AI services process and store information.

These safeguards would need to be evaluated before introducing the product into a real operational environment.

## 4. Safeguards and Limits

The revised prototype demonstrates several safeguards intended to support responsible AI use and preserve human control.

The first safeguard is source transparency. Supported responses include an inline source reference and a dedicated Source section. This allows the technician to identify where the information came from rather than treating the answer as an independent source of truth.

The second safeguard is clarification. When the user enters a supported ambiguous question, such as "What should I check?", the prototype asks for additional information and provides options rather than assuming what the technician means.

The third safeguard is explicit handling of missing information.

During testing, I asked the prototype:

"What controller model and firmware version is installed?"

The original prototype returned a generic message indicating that the question was outside the MVP. After reviewing peer feedback, I revised this behavior so that the system clearly communicates that the requested information was not found in the available service record and suggests other supported questions.

This change demonstrates the intended behavior of an assistant that acknowledges missing information rather than providing an unsupported answer.

The five checkpoint test cases met their defined success criteria. Three additional clarification-flow checks were also completed successfully.

However, these results must be interpreted within the limitations of the prototype. Because its AI behavior is simulated, the tests demonstrate that the predefined interactions behave as intended. They do not establish that a live generative AI model would consistently avoid unsupported information or select the correct source.

A live implementation could still misunderstand questions, retrieve irrelevant information, overlook important details, or generate inaccurate responses even when source references are provided.

Similarly, the privacy risk is currently limited through the use of synthetic data, but production-level privacy and security mechanisms have not been implemented or evaluated.

The technician therefore remains responsible for reviewing the information and making technical decisions. The prototype does not automatically change equipment settings, work orders, or operational records.

Further technical evaluation would be necessary before the product could responsibly support real field operations.

Supporting evidence is available in the [Prototype Revision Documentation](revision.md).

## 5. Entrepreneurial Learning and Course Concepts

### Course Concept 1: Evidence-Based Revision

The course session on Employing Current AI Tools introduced evidence-based revision as an approach to improving prototypes based on observed user behavior rather than adding unrelated functionality.

This concept directly influenced my approach to product development. Peer reviewers identified difficulties understanding which questions the prototype could answer and suggested improvements to source references and unsupported-question handling.

Instead of expanding the product into a broader operational platform, I focused on addressing these specific observations and then tested the revised interactions.

This experience helped me understand the difference between developing a functional prototype and validating a product's value. A prototype can demonstrate that an interaction is possible, but additional evidence is necessary to determine whether it solves a meaningful customer problem.

### Course Concept 2: Human Feedback and Alignment

The course session on Alignment, Values, and Fairness discussed human feedback as a mechanism for influencing AI behavior and aligning systems with desired outcomes.

In my project, peer feedback helped identify the behavior users expected from an AI assistant. Reviewers valued clear answers, supporting sources, and better guidance when information was unavailable.

I used these observations to improve the prototype's predefined behavior. Although this process did not involve training or fine-tuning an AI model, it applied a related principle at the product design level: the system's behavior should reflect human needs and expectations rather than simply produce an output.

For a future implementation, alignment would also require feedback from actual MEP technicians, supervisors, and other affected stakeholders. Their expectations may differ from those of classmates evaluating an academic prototype.

### Application to My ESTEEM Capstone

The most important entrepreneurial lesson from this project is that AI adoption should begin with a clearly defined operational problem rather than with the technology itself.

This lesson is directly applicable to my ESTEEM capstone research with Kelso Industries, where I am exploring technology adoption and digital transformation across MEP field operations.

A successful AI solution would need to provide measurable operational value while addressing the practical concerns of its users. Technical functionality alone would not guarantee adoption.

Factors such as ease of use, information quality, trust, existing workflows, data governance, and organizational readiness would influence whether the technology could be successfully implemented.

If I continued developing this project, my next priority would be to evaluate dynamic information retrieval across multiple sample documents and test the experience with actual MEP field technicians. I would also compare the assistant with existing information-search methods to determine whether it provides measurable improvements.

## Conclusion

Developing the MEP AI Field Assistant helped me better understand the relationship between AI capabilities, product development, human judgment, and responsible implementation.

The project demonstrated the importance of maintaining a focused scope, using feedback to improve the user experience, and communicating the limitations of AI-generated information.

While the current prototype does not establish the reliability or operational value of a production AI system, it provides a practical foundation for further experimentation.

My main conclusion is that a successful AI product should not be evaluated only by what it can generate, but also by the quality of its information, its ability to communicate uncertainty, and the level of control it preserves for the user.

## Course References

- Current State and Future of Generative AI, Lecture 05: Employing Current AI Tools — Evidence-Based Revision, slide 18.
- Current State and Future of Generative AI, Lecture 06: Alignment, Values & Fairness — Human Feedback as an Alignment Signal, slide 6.
