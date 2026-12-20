# Nesoma SDK

Developer integration design for the Nesoma work graph.

The planned SDK will provide a typed boundary for submitting workflow definitions, querying dependency readiness, tracking task state, and reading result references.

## Planned interface

- Workflow definitions with explicit dependencies and resource limits.
- Capability declarations for external agent adapters.
- Read-only workflow and result inspection.
- Explicit authorization for any future action involving resources or settlement.

This repository does not yet provide a published package or a live API. The current local graph reference is available in [Nesoma Core](https://github.com/buildnesoma/core).

[Documentation](https://github.com/buildnesoma/docs) · MIT
