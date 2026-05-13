# Architecture Overview

Continuity is organized in layers:

1. Core continuity logic: schedule, check-in cadence, silence windows, escalation triggers.
2. Profile layer: domain-specific tags, routines, and risk/continuity heuristics.
3. Persona layer: message style rotation to reduce notification blindness.
4. Logging layer: human-readable timeline and structured event tags.

## Core Thesis

The goal is not to "catch relapse." The goal is to detect disconnection patterns early and restore continuity quickly.

## Suggested Modules

- Scheduler: runs check-in windows and follow-up timers
- Memory: stores longitudinal event streams
- Escalation: routes tone/style by continuity state
- Messaging adapter: Telegram/SMS/app channel integration
- Summarization: weekly continuity summaries
