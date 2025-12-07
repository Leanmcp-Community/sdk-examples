# CLI Examples

Examples for testing `@leanmcp/cli` - the command-line tool for creating LeanMCP projects.

## Quick Start

```bash
# Make all scripts executable
chmod +x temp_/*.sh cleanup.sh

# Install the CLI globally
./temp_/01_install_cli.sh

# Create a test project
./temp_/02_create_project.sh

# Install dependencies (if not done during create)
./temp_/05_install_deps.sh

# Start the dev server
./temp_/06_run_dev_server.sh
```

## Scripts in `temp_/`

| Script | Description |
|--------|-------------|
| `01_install_cli.sh` | Install `@leanmcp/cli` globally via npm |
| `02_create_project.sh` | Create a new MCP server project |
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

## Cleanup

```bash
# Remove test projects (keeps scripts)
./cleanup.sh

# Remove everything including temp_ folder
rm -rf temp_
```

## Requirements

- Node.js >= 18.0.0
- npm >= 9.0.0
- `jq` (optional, for pretty JSON output in test scripts)