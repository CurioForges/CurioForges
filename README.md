<p align="center">
  <img src="assets/architecture-banner.svg" alt="CurioForges — Build software that can evolve. Independent business domains, public message contracts and Atelier Kernel infrastructure." width="100%">
</p>

<p align="center">
  <strong>Independent developer &nbsp;·&nbsp; AI-assisted engineering &nbsp;·&nbsp; Automation infrastructure</strong>
</p>

---

## Projects

<table align="center" width="100%">
<tr>
<td width="33%" valign="top" align="left"><details><summary><img src="https://raw.githubusercontent.com/CurioForges/Kernel/master/docs/kernel.svg" width="36" height="36" alt="Atelier Kernel" title="Atelier Kernel"></summary><h3>Atelier Kernel</h3><p><strong>The infrastructure layer for independently evolving business domains.</strong></p><p>A single-host Rust application microkernel designed to reduce the amount of unrelated code that human developers and AI agents must understand.</p><ul><li>Process-level cognitive isolation</li><li>Named message contracts, IPC and execution receipts</li><li>Durable domain-scoped storage, file objects and logs</li><li>Process supervision, dynamic attachment and rolling updates</li><li>Rust, Python and Node.js SDKs</li></ul><p><strong>MIT · Open source</strong></p><p><a href="https://github.com/CurioForges/Kernel">Repository</a> · <a href="https://curioforges.github.io/Kernel/">Website</a> · <a href="https://github.com/CurioForges/Kernel/blob/master/docs/INDEX.md">Documentation</a> · <a href="https://github.com/CurioForges/Kernel/releases">Releases</a></p></details></td>
<td width="33%" valign="top" align="left"><details><summary><img src="https://raw.githubusercontent.com/CurioForges/RunnerMeld/master/docs/runnermeld.svg" width="36" height="36" alt="RunnerMeld" title="RunnerMeld"></summary><h3>RunnerMeld</h3><p><strong>Free CI compute, pooled across providers.</strong></p><p>Built on Atelier Kernel. Brings eligible free cloud compute and local hosts into a Gitea Actions instance, provisioning native runners on demand.</p><ul><li>Cluster: compute allocation and coordination</li><li>Providers: capacity, admission and resource lifecycle</li><li>Gitea: native dispatch and execution results</li><li>Web: domain facts, settings and controls</li></ul><p>Azure Pipelines · CNB Cloud · CircleCI · Local Host</p><p><strong>Apache-2.0 · Open source</strong></p><p><a href="https://github.com/CurioForges/RunnerMeld">Repository</a> · <a href="https://github.com/CurioForges/RunnerMeld#one-command-local-deployment">Deployment</a> · <a href="https://github.com/CurioForges/RunnerMeld/blob/master/CONTRIBUTING.md">Contributing</a></p></details></td>
<td width="33%" valign="top" align="left"><details><summary><img src="https://raw.githubusercontent.com/CurioForges/App/master/src/assets/atelier-mark.svg" width="36" height="36" alt="Atelier" title="Atelier"></summary><h3>Atelier</h3><p><strong>A Windows AI creative workstation for repeatable media production.</strong></p><p>Video localization, multilingual dubbing, reusable production pipelines, scheduling, channel monitoring and authorized publishing. Independent domains coordinate through Atelier Kernel.</p><p><img src="https://raw.githubusercontent.com/CurioForges/App/master/docs/screenshots/home.png" width="280" alt="Atelier application overview"></p><p><strong>Proprietary application · Public beta</strong></p><p><a href="https://github.com/CurioForges/App">Repository</a> · <a href="https://github.com/CurioForges/dist-free">Public distribution</a></p></details></td>
</tr>
</table>

<sub>Click a project icon to expand. / 点击项目图标展开。</sub>

---

<details>
<summary><strong>Architecture</strong></summary>

**Reduce the cognitive scope of change, not just the number of lines of code.**

Instead of requiring a developer or AI agent to understand an entire application, isolate business responsibilities into independent processes and expose their capabilities through public contracts.

| | Architecture layer | Responsibility |
| :---: | :--- | :--- |
| 03 | **Humans &amp; AI agents** | Design, implement, review and verify changes. |
| 02 | **Business domains** | Own business decisions, facts and public handlers. |
| 01 | **Atelier Kernel** | IPC, routing, receipts, persistence, storage and process lifecycle. |

The kernel is a shared foundation, not a business decision-maker. RunnerMeld and Atelier apply this architecture to different problem domains.

</details>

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

<details>
<summary><strong>Engineering principles</strong></summary>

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

</details>

<details>
<summary><strong>关于 CurioForges</strong></summary>

CurioForges 是独立开发品牌，Atelier 是旗下的产品与基础设施体系。

我正在探索面向 AI 辅助软件工程的架构：通过进程级认知隔离、明确的域职责、公开消息契约和统一基础设施，让软件能够以更低的认知成本持续演进。

**谁的职责，谁负责实现；谁的事实，谁负责正确性；谁的缺陷，谁负责修复。**

<p align="center">
  <a href="https://github.com/CurioForges/Kernel/issues">Kernel Issues</a> &nbsp;·&nbsp;
  <a href="https://github.com/CurioForges/RunnerMeld/issues">RunnerMeld Issues</a> &nbsp;·&nbsp;
  <a href="https://github.com/CurioForges?tab=repositories">Public repositories</a>
</p>

</details>
