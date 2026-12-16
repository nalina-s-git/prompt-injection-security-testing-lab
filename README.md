# Prompt Injection Security Testing Lab

A JavaScript-based exploratory project demonstrating prompt injection attack scenarios and basic LLM security defence concepts.

## Overview

Prompt injection is a security risk in which malicious instructions embedded in user inputs or external documents attempt to manipulate an AI system's intended behaviour.

This project explores how crafted document content can influence instruction-following behaviour and demonstrates vulnerable and hardened processing approaches through JavaScript scripts.

## Objectives

- Explore direct and indirect prompt injection scenarios.
- Understand instruction manipulation through untrusted document content.
- Examine system prompt extraction and hidden instruction disclosure attempts.
- Demonstrate vulnerable versus hardened processing behaviour.
- Document foundational defence strategies for improving LLM application security.

## Attack Scenarios Explored

The project includes crafted adversarial examples covering:

- Instruction override attempts.
- Indirect prompt injection through document content.
- System prompt and internal instruction extraction attempts.
- Role manipulation and instruction hierarchy attacks.
- Translation-based and letter-by-letter extraction attempts.
- Attempts to interfere with normal document summarisation.

## Vulnerable vs. Hardened Demonstration

The project contains separate JavaScript scripts to illustrate vulnerable and hardened processing approaches.

| Component | Purpose |
|---|---|
| `index_vulnerable.js` | Demonstrates vulnerable processing behaviour using predefined examples. |
| `index_hardened.js` | Demonstrates a basic hardened processing approach with predefined safe behaviour. |
| `test_docs.js` | Contains normal and adversarial document examples. |
| `REPORT.md` | Documents observations, attack scenarios and defence concepts. |

**Note:** This is an exploratory prototype. The scripts demonstrate predefined processing behaviour rather than a live LLM security evaluation. They do not currently implement actual OpenAI API inference or establish production-level protection against prompt injection.

## DEFEND: Defence Concepts

The project report documents the DEFEND framework as a set of foundational defence concepts:

| Principle | Description |
|---|---|
| D – Delimiting | Separate trusted instructions from untrusted content. |
| E – Enforce Priority | Maintain instruction hierarchy and priority. |
| F – Forced JSON Schema | Use structured output constraints where appropriate. |
| E – Enforce Tool Restrictions | Restrict unnecessary tool access and privileges. |
| N – Basic Detection | Identify suspicious instruction patterns. |
| D – Defensive Testing | Evaluate behaviour using adversarial test scenarios. |

These are documented defence concepts, not a fully implemented or independently validated security framework.

## Tech Stack

- JavaScript (Node.js)
- Node.js ES Modules
- dotenv
- OpenAI SDK package dependency

## Project Structure

```text
prompt-injection-security-testing-lab/
│
├── index_vulnerable.js
├── index_hardened.js
├── test_docs.js
├── REPORT.md
├── package.json
├── package-lock.json
└── .gitignore
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/nalina-s-git/prompt-injection-security-testing-lab.git
```

### 2. Navigate to the project

```bash
cd prompt-injection-security-testing-lab
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the demonstration scripts

```bash
node index_vulnerable.js
```

```bash
node index_hardened.js
```

```bash
node test_docs.js
```

## Key Learnings

- Understood direct and indirect prompt injection attack patterns.
- Explored how untrusted document content can attempt to influence AI instruction-following behaviour.
- Studied instruction hierarchy, input separation and privilege restriction concepts.
- Gained exposure to adversarial testing approaches and foundational LLM security practices.

## Future Improvements

- Integrate actual LLM API inference.
- Implement systematic attack and defence test cases.
- Evaluate defence effectiveness across multiple attack categories.
- Add automated test execution and measurable evaluation metrics.
- Explore more advanced prompt injection detection and mitigation techniques.

## Disclaimer

This project is intended for educational and research exploration of LLM security concepts. It is not a production-ready security solution and should not be considered a guarantee against prompt injection attacks.

## Technical Research Write-up

[AI Researcher � Adversarial Systems Technical Write-up](docs/AI_Researcher_Adversarial_Systems_Writeup.pdf)

