#!/bin/bash

# AIC installation script

echo "Installing aic..."

# Get script directory
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Link npm package
cd "$DIR" && npm link 2>/dev/null

# Add shell function to config
add_to_config() {
    local config_file=$1

    if [ -f "$config_file" ]; then
        # Remove old function if exists
        sed -i '' '/# aic - AI Command Helper/,/alias aic=aic_shell_function/d' "$config_file" 2>/dev/null || true

        echo "" >> "$config_file"
        echo "# aic - AI Command Helper" >> "$config_file"
        echo "aic_shell_function() {" >> "$config_file"
        echo "    if [ \$# -eq 0 ]; then" >> "$config_file"
        echo "        local last_cmd=\$(fc -ln -1 | sed 's/^[[:space:]]*//')" >> "$config_file"
        echo "        command aic --fix \"\$last_cmd\"" >> "$config_file"
        echo "    else" >> "$config_file"
        echo "        command aic \"\$@\"" >> "$config_file"
        echo "    fi" >> "$config_file"
        echo "}" >> "$config_file"
        echo "alias aic=aic_shell_function" >> "$config_file"
        echo "Added to $config_file"
    fi
}

# Add to both zsh and bash configs
[ -f "$HOME/.zshrc" ] && add_to_config "$HOME/.zshrc"
[ -f "$HOME/.bashrc" ] && add_to_config "$HOME/.bashrc"

echo ""
echo "Installation complete!"
echo "Run: source ~/.zshrc  (or source ~/.bashrc)"
