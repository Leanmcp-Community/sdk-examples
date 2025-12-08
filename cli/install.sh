#!/bin/bash
# install.sh - Install @leanmcp/cli for Mac and Linux
#
# Usage:
#   curl -fsSL https://raw.githubusercontent.com/Leanmcp-Community/sdk-examples/refs/heads/main/cli/install.sh | bash
#   or
#   bash install.sh
#

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Minimum required versions
MIN_NODE_VERSION=18
MIN_NPM_VERSION=9

print_banner() {
    echo ""
    echo -e "${BLUE}╔═══════════════════════════════════════════════╗${NC}"
    echo -e "${BLUE}║          LeanMCP CLI Installer                ║${NC}"
    echo -e "${BLUE}║   Create production-ready MCP servers         ║${NC}"
    echo -e "${BLUE}╚═══════════════════════════════════════════════╝${NC}"
    echo ""
}

print_step() {
    echo -e "${BLUE}==>${NC} $1"
}

print_success() {
    echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

# Check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Get major version number
get_major_version() {
    echo "$1" | cut -d. -f1 | sed 's/v//'
}

# Check OS
check_os() {
    print_step "Checking operating system..."
    
    OS="$(uname -s)"
    case "$OS" in
        Linux*)     OS_TYPE="Linux";;
        Darwin*)    OS_TYPE="Mac";;
        *)          OS_TYPE="Unknown";;
    esac
    
    if [ "$OS_TYPE" = "Unknown" ]; then
        print_error "Unsupported operating system: $OS"
        print_error "This installer supports Mac and Linux only."
        exit 1
    fi
    
    print_success "Operating system: $OS_TYPE"
}

# Check Node.js
check_node() {
    print_step "Checking Node.js..."
    
    if ! command_exists node; then
        print_error "Node.js is not installed."
        echo ""
        echo "Please install Node.js >= $MIN_NODE_VERSION:"
        echo "  - Mac: brew install node"
        echo "  - Linux: https://nodejs.org/en/download/"
        echo "  - Or use nvm: https://github.com/nvm-sh/nvm"
        exit 1
    fi
    
    NODE_VERSION=$(node --version)
    NODE_MAJOR=$(get_major_version "$NODE_VERSION")
    
    if [ "$NODE_MAJOR" -lt "$MIN_NODE_VERSION" ]; then
        print_error "Node.js version $NODE_VERSION is too old."
        print_error "Please upgrade to Node.js >= $MIN_NODE_VERSION"
        exit 1
    fi
    
    print_success "Node.js: $NODE_VERSION"
}

# Check npm
check_npm() {
    print_step "Checking npm..."
    
    if ! command_exists npm; then
        print_error "npm is not installed."
        exit 1
    fi
    
    NPM_VERSION=$(npm --version)
    NPM_MAJOR=$(get_major_version "$NPM_VERSION")
    
    if [ "$NPM_MAJOR" -lt "$MIN_NPM_VERSION" ]; then
        print_warning "npm version $NPM_VERSION is old. Recommended: >= $MIN_NPM_VERSION"
        print_warning "Consider running: npm install -g npm@latest"
    else
        print_success "npm: $NPM_VERSION"
    fi
}

# Install @leanmcp/cli
install_cli() {
    print_step "Installing @leanmcp/cli globally..."
    
    npm install -g @leanmcp/cli
    
    print_success "Package installed"
}

# Apply fix for packaging bug
apply_fix() {
    print_step "Applying compatibility fix..."
    
    CLI_PATH=$(npm root -g)/@leanmcp/cli/dist
    
    if [ -f "$CLI_PATH/index.mjs" ] && [ ! -f "$CLI_PATH/index.js" ]; then
        ln -s index.mjs "$CLI_PATH/index.js"
        print_success "Created symlink: index.js -> index.mjs"
    elif [ -f "$CLI_PATH/index.js" ]; then
        print_success "Fix already applied or not needed"
    else
        print_warning "Could not apply fix - dist folder structure unexpected"
    fi
}

# Verify installation
verify_installation() {
    print_step "Verifying installation..."
    
    if ! command_exists leanmcp; then
        print_error "Installation failed - leanmcp command not found"
        echo ""
        echo "Try adding npm global bin to your PATH:"
        echo "  export PATH=\"\$(npm bin -g):\$PATH\""
        exit 1
    fi
    
    VERSION=$(leanmcp --version 2>/dev/null)
    
    if [ -z "$VERSION" ]; then
        print_error "Installation verification failed"
        exit 1
    fi
    
    print_success "leanmcp version: $VERSION"
}

# Print next steps
print_next_steps() {
    echo ""
    echo -e "${GREEN}╔═══════════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║       Installation Complete! 🎉               ║${NC}"
    echo -e "${GREEN}╚═══════════════════════════════════════════════╝${NC}"
    echo ""
    echo "Get started:"
    echo ""
    echo -e "  ${BLUE}leanmcp create my-mcp-server${NC}"
    echo ""
    echo "Commands:"
    echo "  leanmcp create <name>    Create a new MCP server project"
    echo "  leanmcp add <service>    Add a service to existing project"
    echo "  leanmcp --help           Show all commands"
    echo ""
    echo "Documentation: https://docs.leanmcp.dev"
    echo ""
}

# Main installation flow
main() {
    print_banner
    
    check_os
    check_node
    check_npm
    
    echo ""
    install_cli
    apply_fix
    verify_installation
    
    print_next_steps
}

# Run main
main
