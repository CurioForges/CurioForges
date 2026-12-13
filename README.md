<p align="center">
  <img src="assets/architecture-banner.svg" alt="CurioForges — Build software that can evolve. Independent business domains, public message contracts and Atelier Kernel infrastructure." width="100%">
</p>

<p align="center">
  <strong>Independent developer &nbsp;·&nbsp; AI-assisted engineering &nbsp;·&nbsp; Automation infrastructure</strong>
</p>

<p align="center">
  <a href="#projects">Projects</a> &nbsp;/&nbsp;
  <a href="#architecture">Architecture</a> &nbsp;/&nbsp;
  <a href="#engineering-principles">Principles</a> &nbsp;/&nbsp;
  <a href="#关于-curioforges">中文</a>
</p>

---

## Projects

<sub>Select a project icon to reveal its details. / 点击项目图标展开介绍。</sub>

<details>
<summary><img src="https://raw.githubusercontent.com/CurioForges/Kernel/master/docs/kernel.svg" width="64" height="64" alt="Atelier Kernel" title="Atelier Kernel"></summary>

### Atelier Kernel

**The infrastructure layer for independently evolving business domains.**

A single-host Rust application microkernel designed to reduce the amount of unrelated code that human developers and AI agents must understand.

| Capability | Purpose |
| :--- | :--- |
| Process-level cognitive isolation | Change a domain without understanding its neighbors' implementations. |
| Named message contracts | Explicit IPC and execution receipts. |
| Durable infrastructure | Domain-scoped storage, file objects, logs and process supervision. |
| Lifecycle control | Attach, stop and roll-update domains. |
| Multi-language SDKs | Rust, Python and Node.js. |

**MIT · Open source**

[Repository](https://github.com/CurioForges/Kernel) · [Website](https://curioforges.github.io/Kernel/) · [Documentation](https://github.com/CurioForges/Kernel/blob/master/docs/INDEX.md) · [Releases](https://github.com/CurioForges/Kernel/releases)

</details>

<details>
<summary><img src="https://raw.githubusercontent.com/CurioForges/RunnerMeld/master/docs/runnermeld.svg" width="64" height="64" alt="RunnerMeld" title="RunnerMeld"></summary>

### RunnerMeld

**Free CI compute, pooled across providers.**

An open-source application built on Atelier Kernel. It brings eligible free cloud compute and local hosts into a Gitea Actions instance, provisioning native runners on demand.

| Layer | Responsibility |
| :--- | :--- |
| Cluster | Compute allocation and coordination. |
| Providers | Capacity, admission, resource and runner lifecycle. |
| Gitea | Native job dispatch and execution results. |
| Web | Domain facts, settings and management controls. |

Azure Pipelines · CNB Cloud · CircleCI · Local Host

**Apache-2.0 · Open source**

[Repository](https://github.com/CurioForges/RunnerMeld) · [Deployment](https://github.com/CurioForges/RunnerMeld#one-command-local-deployment) · [Contributing](https://github.com/CurioForges/RunnerMeld/blob/master/CONTRIBUTING.md)

</details>

<details>
<summary><img src="https://raw.githubusercontent.com/CurioForges/App/master/src/assets/atelier-mark.svg" width="64" height="64" alt="Atelier" title="Atelier"></summary>

### Atelier

**A Windows AI creative workstation for repeatable media production.**

Video localization, multilingual dubbing, reusable production pipelines, scheduling, channel monitoring and authorized publishing. Independent domains coordinate through Atelier Kernel.

<p align="center"><img src="https://raw.githubusercontent.com/CurioForges/App/master/docs/screenshots/home.png" width="720" alt="Atelier application overview"></p>

**Proprietary application · Public beta**

[Repository](https://github.com/CurioForges/App) · [Public distribution](https://github.com/CurioForges/dist-free)

</details>

---

## Architecture

**Reduce the cognitive scope of change, not just the number of lines of code.**

Instead of requiring a developer or AI agent to understand an entire application, isolate business responsibilities into independent processes and expose their capabilities through public contracts.

| | Architecture layer | Responsibility |
| :---: | :--- | :--- |
| 03 | **Humans &amp; AI agents** | Design, implement, review and verify changes. |
| 02 | **Business domains** | Own business decisions, facts and public handlers. |
| 01 | **Atelier Kernel** | IPC, routing, receipts, persistence, storage and process lifecycle. |

The kernel is a shared foundation, not a business decision-maker. RunnerMeld and Atelier apply this architecture to different problem domains.

<details>
<summary><strong>Technology &amp; engineering workflow</strong></summary>

| Area | Technologies and mechanisms |
| :--- | :--- |
| Runtime | Rust · Independent processes · Named-endpoint IPC |
| SDKs | Rust · Python · Node.js |
| Desktop | Tauri · Rust · Windows |
| Automation | Gitea Actions · GitHub Actions · RunnerMeld |
| Engineering | Public message contracts · Domain-level testing · CI · Rolling updates |

Development agents are replaceable participants in the engineering workflow. Shared infrastructure and application contracts remain independent of any specific agent.

</details>

## Engineering principles

> **Own the responsibility. Own the fact. Own the fix.**

| Principle | Rule |
| :--- | :--- |
| Responsibility | A domain implements only its own responsibilities. |
| Contract isolation | Depend on public contracts, not neighboring implementations. |
| Single authority | Every fact has one authoritative source. |
| Correctness ownership | The provider of a fact owns its correctness; consumers use it according to the contract. |
| Event-driven behavior | Advance from accepted events; do not repeatedly reconfirm established intent. |
| Infrastructure reuse | Implement common mechanisms once. |
| Minimal mechanisms | Add complexity only when an actual requirement justifies it. |

Architecture correctness comes before local implementation correctness. A passing test suite does not justify a mechanism that violates domain boundaries.

---

## 关于 CurioForges

CurioForges 是独立开发品牌，Atelier 是旗下的产品与基础设施体系。

我正在探索面向 AI 辅助软件工程的架构：通过进程级认知隔离、明确的域职责、公开消息契约和统一基础设施，让软件能够以更低的认知成本持续演进。

**谁的职责，谁负责实现；谁的事实，谁负责正确性；谁的缺陷，谁负责修复。**

<p align="center">
  <a href="https://github.com/CurioForges/Kernel/issues">Kernel Issues</a> &nbsp;·&nbsp;
  <a href="https://github.com/CurioForges/RunnerMeld/issues">RunnerMeld Issues</a> &nbsp;·&nbsp;
  <a href="https://github.com/CurioForges?tab=repositories">Public repositories</a>
</p>
