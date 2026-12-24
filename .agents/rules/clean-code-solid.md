---
trigger: always_on
description: Enforces Clean Code and SOLID principles in all code written or refactored.
---

# Clean Code & SOLID Engineering Rule

Always apply Clean Code and SOLID principles when creating, editing, or refactoring code.

## Clean Code

- **Intent-revealing names**: Use clear, descriptive, consistent names for files, components, functions, variables, and types.
- **Small, focused functions**: Keep functions and components concise, doing one clear job. Prefer early returns over deeply nested conditionals.
- **No magic values or dead code**: Extract repeated literals/configs into named constants; remove unused imports, variables, and commented-out code.
- **Readable over clever**: Favor straightforward, self-documenting code. Write comments only to explain *why* (non-obvious constraints or trade-offs), never *what*.
- **Explicit error & edge-case handling**: Validate external inputs/responses, handle failure states gracefully, and avoid silent assumptions.

## SOLID Principles

- **S — Single Responsibility (SRP)**: Give every module, component, hook, and utility one clear responsibility. Separate data fetching, domain types, static data/constants, and UI presentation.
- **O — Open/Closed (OCP)**: Make components and utilities extensible via props, composition, or configuration maps instead of modifying existing logic with growing `if/else` or `switch` blocks.
- **L — Liskov Substitution (LSP)**: Wrapper components and specialized implementations must preserve the expected contracts, props, and behavior of their base types/elements.
- **I — Interface Segregation (ISP)**: Keep TypeScript interfaces and component props lean and focused—never force a component or function to accept fields it does not use.
- **D — Dependency Inversion (DIP)**: Depend on abstractions (types, interfaces, props, or injected dependencies) rather than tightly coupling UI components to concrete external services or side effects.
