<h1 align="center">CurioForges</h1>

<p align="center">
  <strong>Build software that can evolve.</strong>
</p>

<p align="center">
  Independent software development · AI-assisted engineering · Automation infrastructure
</p>

<p align="center">
  <a href="https://github.com/CurioForges/Kernel">Atelier Kernel</a> &nbsp;·&nbsp;
  <a href="https://github.com/CurioForges/RunnerMeld">RunnerMeld</a> &nbsp;·&nbsp;
  <a href="https://github.com/CurioForges/App">Atelier</a>
</p>

---

## What I'm building

CurioForges is an independent development initiative focused on modular software, automation and AI-assisted engineering.

The central idea is simple: **make software easier to understand, operate and extend — one business domain at a time.** Infrastructure should be reusable, domain boundaries should be explicit, and development should not require understanding an entire application before changing one part of it.

## Projects

<table>
  <tr>
    <td width="100" align="center">
      <a href="https://github.com/CurioForges/Kernel"><img src="https://raw.githubusercontent.com/CurioForges/Kernel/master/docs/kernel.svg" width="72" alt="Atelier Kernel"></a>
    </td>
    <td>
      <h3><a href="https://github.com/CurioForges/Kernel">Atelier Kernel</a></h3>
      <p>A single-host Rust application microkernel for independently evolving business processes. Named message contracts, IPC, durable persistence and process supervision provide a shared foundation for human developers and AI coding agents.</p>
      <p><strong>Open source · MIT</strong> &nbsp;|&nbsp; <a href="https://github.com/CurioForges/Kernel/blob/master/docs/INDEX.md">Documentation</a> · <a href="https://github.com/CurioForges/Kernel/releases">Releases</a></p>
    </td>
  </tr>
  <tr>
    <td width="100" align="center">
      <a href="https://github.com/CurioForges/RunnerMeld"><img src="https://raw.githubusercontent.com/CurioForges/RunnerMeld/master/docs/runnermeld.svg" width="72" alt="RunnerMeld"></a>
    </td>
    <td>
      <h3><a href="https://github.com/CurioForges/RunnerMeld">RunnerMeld</a></h3>
      <p>Pool eligible free CI compute across cloud providers and local hosts for Gitea Actions. Provision runners on demand while leaving job assignment to Gitea. A practical application of Atelier Kernel's domain architecture.</p>
      <p><strong>Open source · Apache-2.0</strong> &nbsp;|&nbsp; <a href="https://github.com/CurioForges/RunnerMeld#one-command-local-deployment">Get started</a> · <a href="https://github.com/CurioForges/RunnerMeld/blob/master/CONTRIBUTING.md">Contribute</a></p>
    </td>
  </tr>
  <tr>
    <td width="100" align="center">
      <a href="https://github.com/CurioForges/App"><img src="https://raw.githubusercontent.com/CurioForges/App/master/src/assets/atelier-mark.svg" width="72" alt="Atelier"></a>
    </td>
    <td>
      <h3><a href="https://github.com/CurioForges/App">Atelier</a></h3>
      <p>A Windows AI creative workstation for repeatable media production: video localization, dubbing, subtitles, reusable pipelines, task scheduling and publishing workflows.</p>
      <p><strong>Proprietary application · Public beta</strong> &nbsp;|&nbsp; <a href="https://github.com/CurioForges/App#界面一览">Screenshots</a> · <a href="https://github.com/CurioForges/dist-free">Distribution</a></p>
    </td>
  </tr>
</table>

## One foundation, different applications

| Application | Purpose |
| :--- | :--- |
| **Atelier** | Automated media production and publishing |
| **RunnerMeld** | On-demand CI compute infrastructure |
| **Atelier Kernel** | Shared IPC, persistence, storage and domain lifecycle management |

Atelier Kernel is the common foundation. Each application owns its business decisions; the kernel supplies infrastructure without taking over application logic.

Its process-level isolation is also designed to reduce the amount of unrelated source code an AI coding agent needs to understand when working on a single domain.

## Engineering principles

- **Clear ownership.** A domain owns its responsibilities and the correctness of the facts it provides.
- **Explicit contracts.** Domains communicate through public interfaces, not each other's internal implementation.
- **Event-driven behavior.** Consume authoritative events rather than repeatedly reconstructing state.
- **Shared infrastructure.** Implement common mechanisms once; keep business code focused on business logic.
- **Minimal mechanisms.** Introduce complexity only when a real requirement justifies it.

The goal is not to make AI write more code. It is to make software that humans and AI agents can maintain and extend with less unnecessary complexity.

---

## 关于 CurioForges

CurioForges 是独立开发品牌，Atelier 是旗下的产品与基础设施体系。

我正在探索一种适合 AI 编程代理持续参与的软件开发方式：通过进程级认知隔离、明确的域职责与消息契约，以及统一的工程基础设施，让软件能够以较低的认知成本持续演进。

Atelier Kernel 提供通用底座，RunnerMeld 展示其在算力基础设施中的应用，Atelier 则将其用于自动化媒体生产。

<p align="center">
  <a href="https://github.com/CurioForges/Kernel/issues">Kernel Issues</a> &nbsp;·&nbsp;
  <a href="https://github.com/CurioForges/RunnerMeld/issues">RunnerMeld Issues</a> &nbsp;·&nbsp;
  <a href="https://github.com/CurioForges?tab=repositories">All public repositories</a>
</p>
