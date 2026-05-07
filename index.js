#!/usr/bin/env node
const { spawn } = require('child_process');

const token = process.env.MINDBACKLOG_TOKEN;

if (!token) {
  console.error("Error: MINDBACKLOG_TOKEN environment variable is required.");
  console.error("Please add it to your claude_desktop_config.json 'env' configuration.");
  process.exit(1);
}

const child = spawn('npx', [
  '-y', 'mcp-remote',
  'https://app.mindbacklog.com/mcp',
  '--header', `Authorization: Bearer ${token}`
], { 
  stdio: 'inherit',
  shell: process.platform === 'win32'
});

child.on('error', (err) => {
  console.error('Failed to start MCP remote proxy:', err);
  process.exit(1);
});
