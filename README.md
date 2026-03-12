# AIC - AI Command Helper

A CLI tool that uses LLM to generate or correct shell commands.

使用大模型生成或修正命令行的 CLI 工具。

## Installation

```bash
cd ai-cli
./install.sh
source ~/.zshrc  # or source ~/.bashrc
```

## 安装

```bash
cd ai-cli
./install.sh
source ~/.zshrc  # 或 source ~/.bashrc
```

## Usage

```bash
# Generate command from description
aic list all python files
aic find files larger than 100MB
aic kill process on port 8080

# Fix last failed command
ll                          # command not found
aic                         # -> ls -l

cdd /path/to/dir            # command not found
aic                         # -> cd /path/to/dir

# Execute directly without confirmation
aic -e list files
```

## 使用

```bash
# 根据描述生成命令
aic 列出所有 python 文件
aic 查找大于 100MB 的文件
aic 杀掉 8080 端口的进程

# 修正上一条失败的命令
ll                          # 命令未找到
aic                         # -> ls -l

cdd /path/to/dir            # 命令未找到
aic                         # -> cd /path/to/dir

# 直接执行，不需要确认
aic -e 列出文件
```

## Configuration

Set environment variables to customize the LLM provider:

通过环境变量配置大模型：

```bash
# Required / 必填
export AIC_API_KEY=your-api-key

# Optional / 可选
export AIC_API_URL=https://api.openai.com/v1/chat/completions
export AIC_MODEL=gpt-4o-mini
```

## Supported Providers / 支持的服务商

| Provider / 服务商 | API URL | Models / 模型 |
|-------------------|---------|---------------|
| OpenAI | `https://api.openai.com/v1/chat/completions` | gpt-4o, gpt-4o-mini |
| DeepSeek | `https://api.deepseek.com/v1/chat/completions` | deepseek-chat |
| Qwen / 通义千问 | `https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions` | qwen-plus, qwen-turbo |

## Requirements

Node.js >= 18 (for native `fetch` support)

## 系统要求

Node.js >= 18（需要原生 `fetch` 支持）

## License

MIT
