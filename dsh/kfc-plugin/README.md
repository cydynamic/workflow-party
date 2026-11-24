# KFC Personal Plugin

KFC Personal Plugin routes personal development work through local requirement, design, implementation, verification, acceptance, and feedback stages.

- package source: `kfc-plugin/`
- workflow state: `<project>/.kfc/`
- personal registry: `KFC_CONFIG_HOME` or `~/.config/kfc-plugin/`
- entry skill: `kfc/SKILL.md`
- plugin manifest: `plugin.json`

The package contains no network reporting, company workflow integration, automatic dependency installation, or company quality gate. Package-level worker removal uses the preview and plan hash flow in `kfc-flow-router/scripts/package-workers.js`.

Run `node scripts/release-marketplace.js <workflow-party-git-root>` to build the Codex, Claude Code, Kiro and DSH packages. The installed skill locates the bundled Node script from its own directory.

The DSH package accepts `>=0.2.2-rc.1` and loads its skill provider from the running host. Later host versions can install it without a version-list update. Breaking changes to the host skill API may still require an adapter update.
