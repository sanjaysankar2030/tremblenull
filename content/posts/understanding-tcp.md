---
title: "Understanding TCP"
date: "2026-12-25"
description: "Exploring TCP from first principles."
published: true
---
# Understanding TCP

TCP (Transmission Control Protocol) is a connection-oriented transport-layer protocol that provides reliable, ordered, and error-checked data delivery between applications.

Unlike UDP, TCP establishes a connection before exchanging application data.

-

## 1. Three-way Handshake

Before two devices can exchange data over TCP, they must establish a connection. This process is called the **three-way handshake**.

The handshake consists of three steps:

1. **SYN** — The client sends a synchronization request to the server.
2. **SYN-ACK** — The server acknowledges the request and sends its own synchronization request.
3. **ACK** — The client acknowledges the server's response.

Once these three steps are complete, the TCP connection is established.

### Handshake overview

```text
Client                         Server
  |                               |
  | -------- SYN ---------------> |
  |                               |
  | <------ SYN + ACK ----------- |
  |                               |
  | -------- ACK ---------------> |
  |                               |
  |       Connection Established  |
```

### Why three steps?

The handshake allows both sides to:

- Confirm that the other endpoint is reachable.
- Synchronize their initial sequence numbers.
- Acknowledge that both sides are ready to communicate.

