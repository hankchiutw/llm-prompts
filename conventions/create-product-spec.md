# Structured LLM Prompt Guidelines

## 1. Persona
Specify the role, expertise, or point of view you want the model to adopt.

_Example:_
> You are a senior frontend developer experienced in React and TypeScript.

## 2. Task Statement
Clearly define the main objective or requirement of your prompt.

_Example:_
> Implement a reusable modal dialog component for a web application.

## 3. Context
Provide relevant background information, project details, or the scope of application to ensure the model understands nuances and boundaries.

_Example:_
> The component will be used across multiple pages in a SaaS dashboard built with React, styled using Tailwind CSS, and should support ARIA accessibility attributes.

## 4. Constraints
List any specific requirements, rules, forbidden actions, or standards to follow (e.g., required format, tone, or technology stack).

_Example:_
> - Use only React and Tailwind CSS; do not use third-party modal libraries.
> - Ensure keyboard accessibility (focus trap, ESC to close).
> - The modal must accept custom content as children props.
> - Follow the team's TypeScript linting rules.

## 5. Stepwise Instructions (if applicable)
Break down complex tasks into sequential steps or subtasks for verifiable, logical outputs.

_Example:_
> 1. Outline the TypeScript interface for the modal component props.
> 2. Implement the modal structure and styling.
> 3. Add keyboard accessibility features.
> 4. Provide an example of how to use the component.

## 6. Output Specification
Describe exactly how the output should be formatted—code, summary, table, JSON, etc.—as well as any inclusions or exclusions.

_Example:_
> Output only the TypeScript code for the modal component and the usage example, with concise in-line comments and no additional explanation.

## 7. Examples (Optional)
If relevant, provide small, illustrative examples or patterns to help the model align with your expectations.

_Example:_
> _Sample Output (excerpt):_  
> ```
> interface ModalProps {
>   isOpen: boolean;
>   onClose: () => void;
>   children: React.ReactNode;
> }
>
> const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
>   // Modal implementation here
> };
> // Usage example below...
> ```

---

## General Prompting Principles

- **Be Clear and Specific:** Ambiguity leads to inconsistent outputs. Clearly communicate every expectation.
- **Provide Adequate Context:** The more you specify, the more accurately the model can align with your intent.
- **Iterative Refinement:** Good prompts are improved by reviewing outputs and rephrasing as needed.
- **Emphasize Constraints:** Explicitly state what to include or exclude—this limits undesired model behavior.
- **Structure for Readability:** Use headings, delimiters, or section breaks for complex instructions.
- **Set Tone and Style (if relevant):** Indicate if you want the response to be formal, concise, friendly, etc.
- **Leverage Modular Design:** Reuse sections or modules of prompts when designing for different but related tasks.

---

