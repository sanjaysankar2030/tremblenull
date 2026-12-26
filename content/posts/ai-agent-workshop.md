---
title: "Impressions on the new AI Landscape"
date: "2026-12-26"
description: "Exploring the new technolgies in AI from first principles."
published: true
---

Over the past few days, I had the opportunity to explore this landscape through technical sessions and hands-on exercises.
The learning experience covered several interconnected areas, including  Retrieval-Augmented Generation (RAG), Agentic AI, Model Context Protocol (MCP) and workflow automation.

Rather than simply listing the technologies I encountered, I wanted to document some of the concepts, experiments and observations that helped me understand how these systems fit together.

## 1. Understanding the Foundations

One of the first things I explored was the distinction between an AI agent and agentic AI.

An AI agent can perform tasks using a set of instructions and available tools. 
Agentic AI takes this further by introducing systems capable of planning, making decisions and coordinating multiple actions toward a larger objective.

Understanding  embeddings, positional information and attention mechanisms provided a better picture of how text is represented and processed by these models.

A simplified view of the text-generation process looks like this:

```text
Input Text
    |
    v
Tokenization
    |
    v
Token Embeddings
    |
    v
Positional Information
    |
    v
Transformer Blocks
    |
    v
Output Probabilities
    |
    v
Next Token Selection
    |
    v
Generated Text
```

The interesting part is how these relatively fundamental operations come together to support capabilities such as text generation and contextual understanding.

## 2. Beyond Prompting: RAG and Agentic Systems

A language model is limited by the information available to it during inference. Retrieval-Augmented Generation addresses this limitation by retrieving relevant information from an external knowledge source and supplying it as context.

I experimented with document processing, embeddings and vector stores to understand the underlying retrieval pipeline.

### Understanding the RAG data flow

The process can be divided into two stages: document ingestion and query retrieval.

**Document ingestion**

```mermaid
flowchart TD
    A[PDF Documents] --> B[Text Extraction]
    B --> C[Text Chunking]
    C --> D[Embedding Model]
    D --> E[Vector Store]
```

**Query and retrieval**

```mermaid
flowchart TD
    A[User Query] --> B[Query Embedding]
    B --> C[Vector Search]
    C --> D[Relevant Documents]
    D --> E[LLM + Context]
    E --> F[Generated Answer]
```

I also came across Agentic RAG, where an agent can decide what information to retrieve, perform retrieval operations and generating an answer.

This introduced an interesting perspective: retrieval does not always have to be a fixed operation. It can become part of a decision-making process.

### Experimenting with vector stores

During the practical sessions, I explored:

- Gemini embeddings for converting text into numerical representations.
- Qdrant as a vector database.
- n8n Simple Vector Store as an alternative for experimentation.
- Simple Memory for maintaining conversational context.

These exercises helped connect the theoretical concept of semantic search with an actual working retrieval workflow.

## 3. Connecting Systems Through APIs and MCP

APIs have long provided a standard way for applications to communicate. However, connecting language models to external tools introduces additional requirements around tool discovery, interaction and context.

This is where the Model Context Protocol (MCP) becomes interesting.

MCP provides a standardized interface through which AI applications can discover and interact with external tools and data sources.

A simplified MCP interaction looks like this:

```mermaid
flowchart TD
    A[User] --> B[AI Application]
    B --> C[MCP Client]
    C <-->|Tool Discovery and Calls| D[MCP Server]
    D --> E[External Tools]
    E --> F[Data Sources / APIs]
    F --> D
    D --> C
    C --> B
    B --> A
```

I explored MCP integrations with GitHub and n8n, along with a demonstration of building a custom MCP server.

One demonstration involved exposing a calculator tool through an n8n MCP Server Trigger and testing it using MCP Inspector.

This helped me understand how an AI application can move beyond generating responses and actually interact with external services.

## 4. Experimenting with Workflow Automation

A significant part of the learning experience involved n8n, a workflow automation platform.

I started with basic workflows involving Gmail and gradually explored more complex integrations involving Google Drive, HTTP requests, AI agents and external tools.

Some practical exercises included:

- Building an email automation workflow with file attachments.
- Exploring document retrieval using embeddings and vector stores.
- Connecting GitHub functionality through an MCP integration.
- Designing an intelligent college helpdesk workflow.
- Collaborating on a multi-agent content generation pipeline.

### Email automation workflow

One of my individual exercises involved creating an email automation workflow that attached an AI-generated meme to an email.

The workflow connected Gmail and Google Drive, using binary data to transfer the downloaded image as an attachment.

```mermaid
flowchart TD
    A[Workflow Trigger] --> B[Edit Fields]
    B --> C[Gmail Configuration]
    D[Google Drive] --> E[Download File]
    E --> F[Binary Data]
    C --> G[Send Email]
    F --> G
```

**Workflow screenshot**

![n8n email automation workflow](/images/n8n-email-workflow.png)

### Multi-agent content pipeline

Another interesting exercise involved a sequence of agents responsible for researching, writing, reviewing, editing and summarizing content.

```mermaid
flowchart TD
    A[Topic] --> B[Researcher]
    B --> C[Writer]
    C --> D[Critic]
    D --> E[Editor]
    E --> F[Summarizer]
    F --> G[Final Output]
```

Each agent had a different responsibility, while the workflow coordinated the overall process.

**Workflow screenshot**

![n8n multi-agent content pipeline](/images/n8n-multi-agent-workflow.png)

However, connecting multiple agents does not automatically make a system intelligent. The quality of the overall result still depends on the instructions, context, tools and evaluation mechanisms used at each stage.

## 5. Exploring the Local AI Ecosystem

I also got introduced to running language models locally using Ollama.

Experimenting with smaller models such as Qwen3 0.6B provided an initial look at local inference and the possibility of running AI applications without depending entirely on hosted services.

Alongside this, I explored OpenClaw and Hermes Agent, which introduced different approaches to building tool-enabled AI environments.

### OpenClaw

OpenClaw introduced me to another approach to interacting with AI agents and their tools.

Rather than treating an LLM as an isolated chatbot, these environments demonstrate how models can be connected to tools and external capabilities to perform tasks.

### Local inference with Ollama

The basic interaction with Ollama can be performed directly from the terminal:

```bash
# Download a model
ollama pull qwen3:0.6b

# Run the model
ollama run qwen3:0.6b
```

This provided a starting point for understanding local model execution and the trade-offs involved in using smaller models.

## 6. Evaluating AI Systems: Promptfoo and Langfuse

One particularly important realization was that developing an AI application is only part of the problem.

Understanding its behaviour, identifying failures and evaluating its reliability are equally important.

I was introduced to two tools that approach these problems from different directions.

### Promptfoo

Promptfoo helps evaluate prompts and language models against predefined test cases.

Instead of manually checking every response, we can define inputs, expected conditions and evaluation criteria.

For example, a simple evaluation configuration could look like this:

```yaml
description: Basic AI response evaluation

prompts:
  - "Answer the following question: {{question}}"

providers:
  - openai:gpt-4o-mini

tests:
  - vars:
      question: "What is RAG?"
    assert:
      - type: contains
        value: "retrieval"

  - vars:
      question: "What is MCP?"
    assert:
      - type: contains
        value: "protocol"
```

The configuration defines two test cases and checks whether the generated responses contain expected terms.

Run the evaluation using:

```bash
npx promptfoo eval
```

This is a basic example, but the same approach can be extended with more meaningful assertions, model comparisons and custom evaluation logic.

### Langfuse

Langfuse focuses on observability.

A trace can help inspect the prompts, model responses, tool calls, token usage and execution times associated with a request.

This is particularly useful when working with agentic systems because a single user request may involve several internal operations.

Together, these tools introduce two important development practices:

- Testing whether an AI system produces acceptable outputs.
- Observing what actually happens during its execution.

## 7. What I Took Away

The most important takeaway from this experience was understanding that modern AI applications are not isolated models.

They are systems composed of multiple interacting components.

| Component | Responsibility |
|---|---|
| Language Models | Understanding and generating text |
| Embeddings | Representing information numerically |
| Vector Databases | Retrieving semantically relevant information |
| APIs | Enabling application-to-application communication |
| MCP | Standardizing tool and context integration |
| AI Agents | Coordinating decisions and actions |
| Workflow Engines | Orchestrating multiple operations |
| Evaluation Tools | Measuring output quality |
| Observability Tools | Understanding execution behaviour |

Each component addresses a different problem, and understanding how they fit together is more valuable than simply knowing the names of the tools.

## 8. Looking Ahead

This was an introductory exploration rather than an attempt to master every technology involved.

There is still a considerable amount to understand, particularly around the internal workings of language models, retrieval strategies, agent architectures and the reliability of multi-agent systems.

I would like to explore these topics further, moving beyond visual workflow builders and experimenting with implementing some of these ideas programmatically.

In particular, I am interested in understanding how these systems work internally rather than relying entirely on abstractions provided by existing platforms.

Ultimately, the goal is not just to use AI tools, but to understand the systems behind them well enough to build something useful independently.

---

*Learning is more meaningful when experimentation goes hand in hand with understanding the underlying concepts.*.
