# CLI Examples

Examples for testing `@leanmcp/cli` - the command-line tool for creating LeanMCP projects.

## One-Line Install (Mac/Linux)

```bash
curl -fsSL https://raw.githubusercontent.com/Leanmcp-Community/sdk-examples/refs/heads/main/cli/install.sh | bash
```

This installs `@leanmcp/cli` globally with all prerequisites checked.

## Quick Start

```bash
# Make all scripts executable
chmod +x *.sh

# Install the CLI globally
./01_install_cli.sh

# Create a test project (created in temp_/)
./02_create_project.sh

# Install dependencies (if not done during create)
./05_install_deps.sh

# Start the dev server
./06_run_dev_server.sh
```

## Scripts

| Script | Description |
|--------|-------------|
| `01_install_cli.sh` | Install `@leanmcp/cli` globally via npm |
| `02_create_project.sh` | Create a new MCP server project in `temp_/` |
| `02_01_create_project_install.sh` | Create project with auto-install |
| `02_02_create_project_no_install.sh` | Create project without installing |
| `02_03_create_project_allow_all.sh` | Create project with --allow-all |
| `03_create_project_npx.sh` | Create project using npx (no global install) |
| `04_add_service.sh` | Add a new service to existing project |
| `05_install_deps.sh` | Install npm dependencies |
| `06_run_dev_server.sh` | Start dev server with hot reload |
| `07_test_list_tools.sh` | List available tools via curl |
| `08_test_call_tool.sh` | Call a tool via curl |
| `09_health_check.sh` | Check server health endpoint |
| `10_custom_port.sh` | Run dev server on custom port |
| `11_build_project.sh` | Build for production |
| `12_run_production.sh` | Run production build |
| `13_login.sh` | Authenticate with LeanMCP cloud |
| `14_whoami.sh` | Check current authentication status |
| `15_projects_list.sh` | List all cloud projects |
| `16_deploy.sh` | Deploy project to LeanMCP cloud |
| `17_projects_get.sh` | Get details of a specific project |
| `18_projects_delete.sh` | Delete a project from cloud |
| `19_logout.sh` | Log out from LeanMCP cloud |
| `20_full_workflow.sh` | Complete workflow: create, build, deploy |

## Folder Structure

```
cli/
├── *.sh              # All scripts in base folder
├── cleanup.sh        # Cleanup script
├── README.md
└── temp_/            # Generated projects go here
    ├── my-test-mcp-server/
    └── my-npx-mcp-server/
```

## Cleanup

```bash
# Remove all generated projects in temp_/
./cleanup.sh
```

## Requirements

- Node.js >= 18.0.0
- npm >= 9.0.0
- `jq` (optional, for pretty JSON output in test scripts)