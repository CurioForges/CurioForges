<p align="center">
  <img src="https://raw.githubusercontent.com/CurioForges/CurioForges/23af857fe5628586de405f989cc0af3df10cc3a0/assets/architecture-banner.svg" alt="CurioForge — Build software that can evolve. Independent business domains, public message contracts and Atelier Kernel infrastructure." width="100%">
</p>

<p align="center">
  <strong>Independent developer &nbsp;·&nbsp; AI-assisted engineering &nbsp;·&nbsp; Automation infrastructure</strong>
</p>

<p align="center">
  <a href="https://github.com/CurioForges/Kernel" title="Atelier Kernel"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/project-kernel-dark.svg"><img src="assets/project-kernel-light.svg" width="152" height="24" alt="Atelier Kernel"></picture></a><a href="https://github.com/CurioForges/RunnerMeld" title="RunnerMeld"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/project-runnermeld-dark.svg"><img src="assets/project-runnermeld-light.svg" width="141" height="24" alt="RunnerMeld"></picture></a><a href="https://github.com/CurioForges/App" title="Atelier"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/project-atelier-dark.svg"><img src="assets/project-atelier-light.svg" width="78" height="24" alt="Atelier"></picture></a>
</p>

---

<details>
<summary><strong>Projects &amp; Architecture</strong></summary>

## Projects
### Atelier Kernel

<strong>The infrastructure layer for independently evolving business domains.</strong>

A single-host Rust application microkernel designed to reduce the amount of unrelated code that human developers and AI agents must understand.

- Process-level cognitive isolation
- Named message contracts, IPC and execution receipts
- Durable domain-scoped storage, file objects and logs
- Process supervision, dynamic attachment and rolling updates
- Rust, Python and Node.js SDKs

<strong>MIT · Open source</strong>

<a href="https://github.com/CurioForges/Kernel">Repository</a> · <a href="https://curioforges.github.io/Kernel/">Website</a> · <a href="https://github.com/CurioForges/Kernel/blob/master/docs/INDEX.md">Documentation</a> · <a href="https://github.com/CurioForges/Kernel/releases">Releases</a>

### RunnerMeld

<strong>Free CI compute, pooled across providers.</strong>

Built on Atelier Kernel. Brings eligible free cloud compute and local hosts into a Gitea Actions instance, provisioning native runners on demand.

- Cluster: compute allocation and coordination
- Providers: capacity, admission and resource lifecycle
- Gitea: native dispatch and execution results
- Web: domain facts, settings and controls

Azure Pipelines · CNB Cloud · CircleCI · Local Host

<strong>Apache-2.0 · Open source</strong>

<a href="https://github.com/CurioForges/RunnerMeld">Repository</a> · <a href="https://github.com/CurioForges/RunnerMeld#one-command-local-deployment">Deployment</a> · <a href="https://github.com/CurioForges/RunnerMeld/blob/master/CONTRIBUTING.md">Contributing</a>

### Atelier

<strong>A Windows AI creative workstation for repeatable media production.</strong>

Video localization, multilingual dubbing, reusable production pipelines, scheduling, channel monitoring and authorized publishing. Independent domains coordinate through Atelier Kernel.

<img src="https://raw.githubusercontent.com/CurioForges/App/master/docs/screenshots/home.png" width="720" alt="Atelier application overview">

<strong>Proprietary application · Public beta</strong>

<a href="https://github.com/CurioForges/App">Repository</a> · <a href="https://github.com/CurioForges/dist-free">Public distribution</a>

## Architecture

**Reduce the cognitive scope of change, not just the number of lines of code.**

Instead of requiring a developer or AI agent to understand an entire application, isolate business responsibilities into independent processes and expose their capabilities through public contracts.

| | Architecture layer | Responsibility |
| :---: | :--- | :--- |
| 03 | **Humans &amp; AI agents** | Design, implement, review and verify changes. |
| 02 | **Business domains** | Own business decisions, facts and public handlers. |
| 01 | **Atelier Kernel** | IPC, routing, receipts, persistence, storage and process lifecycle. |

The kernel is a shared foundation, not a business decision-maker. RunnerMeld and Atelier apply this architecture to different problem domains.

## Technology &amp; engineering workflow

| Area | Technologies and mechanisms |
| :--- | :--- |
| Runtime | Rust · Independent processes · Named-endpoint IPC |
| SDKs | Rust · Python · Node.js |
| Desktop | Tauri · Rust · Windows |
| Automation | Gitea Actions · GitHub Actions · RunnerMeld |
| Engineering | Public message contracts · Domain-level testing · CI · Rolling updates |

Development agents are replaceable participants in the engineering workflow. Shared infrastructure and application contracts remain independent of any specific agent.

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

## 关于 CurioForges

CurioForges 是独立开发品牌，Atelier 是旗下的产品与基础设施体系。

我正在探索面向 AI 辅助软件工程的架构：通过进程级认知隔离、明确的域职责、公开消息契约和统一基础设施，让软件能够以更低的认知成本持续演进。

**谁的职责，谁负责实现；谁的事实，谁负责正确性；谁的缺陷，谁负责修复。**

<p align="center">
  <a href="https://github.com/CurioForges/Kernel/issues">Kernel Issues</a> &nbsp;·&nbsp;
  <a href="https://github.com/CurioForges/RunnerMeld/issues">RunnerMeld Issues</a> &nbsp;·&nbsp;
  <a href="https://github.com/CurioForges?tab=repositories">Public repositories</a>
</p>

</details>
