---
name: comfyui
description: Guidelines and instructions for controlling ComfyUI, managing workflows, developing custom nodes, and configuring ComfyUI MCP servers or browser access. Activate this skill when working with ComfyUI, troubleshooting connections, or configuring ComfyUI integration.
---

# ComfyUI Integration & Guidelines

This skill provides the instructions for interacting with and managing the ComfyUI workspace, server, and its MCP integrations.

## 1. Running and Configuring the ComfyUI Server

ComfyUI is a Python-based node graph execution engine. It can be run locally using the virtual environment:

- **Launch Command**:
  ```bash
  /home/kodex/ComfyUI/.venv/bin/python3 main.py
  ```
- **Listening Interface**:
  - By default, ComfyUI binds to `127.0.0.1:8188` (localhost only).
  - To allow remote access (e.g., if running in a VM/remote server and accessing via a different machine's browser), start it with:
    ```bash
    /home/kodex/ComfyUI/.venv/bin/python3 main.py --listen 0.0.0.0
    ```
  - Use `--port PORT` to change the listening port (default is `8188`).

## 2. Accessing the ComfyUI Browser Interface

To access the ComfyUI interface at `http://localhost:8188/` from a web browser:

1. **If running locally**:
   - Start the server using the default settings and navigate to `http://localhost:8188/` in your browser.
2. **If running on a remote VM / Container**:
   - **Method A: Port Forwarding (Recommended)**:
     Set up an SSH tunnel from your local machine to forward port 8188:
     ```bash
     ssh -L 8188:127.0.0.1:8188 user@remote-ip
     ```
     Once the tunnel is active, you can open `http://localhost:8188/` in your local browser.
   - **Method B: Bind to All Interfaces**:
     Start ComfyUI using the `--listen 0.0.0.0` flag, then navigate to `http://<remote-ip>:8188/` in your browser.

## 3. Model Context Protocol (MCP) Integration

The workspace includes a pre-configured `.agents/mcp_config.json` file to enable the `comfyui-mcp` server. 

### Server Details:
- **Project**: [artokun/comfyui-mcp](https://github.com/artokun/comfyui-mcp)
- **Configuration**: Exposes 88 tools and 14 AI skills to Claude/Antigravity for full workflow automation, node editing, and generation control.
- **Run Command**:
  ```bash
  node /home/kodex/ComfyUI/node_modules/comfyui-mcp/dist/index.js --comfyui-url http://127.0.0.1:8188
  ```

This allows the agent to generate images, check generation queues, upload images, query models, and manage custom nodes dynamically.
