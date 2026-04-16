const fs = require("node:fs");
const path = require("node:path");
const { McpServer } = require("@modelcontextprotocol/sdk/server/mcp.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { z } = require("zod");

const projectPath = process.cwd();

function toProjectPath(relativePath) {
  const resolvedPath = path.resolve(projectPath, relativePath);
  if (!resolvedPath.startsWith(projectPath)) {
    throw new Error("Path is outside the project root");
  }
  return resolvedPath;
}

const server = new McpServer({
  name: "stitch-local",
  version: "1.0.0"
});

server.tool(
  "list_files",
  "List files and folders in a project directory.",
  {
    dir: z.string().optional().describe("Relative directory path. Defaults to project root.")
  },
  async ({ dir }) => {
    const targetDir = toProjectPath(dir || ".");
    const entries = fs.readdirSync(targetDir, { withFileTypes: true })
      .map((entry) => ({
        name: entry.name,
        type: entry.isDirectory() ? "directory" : "file"
      }));

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({ directory: path.relative(projectPath, targetDir) || ".", entries }, null, 2)
        }
      ]
    };
  }
);

server.tool(
  "read_file",
  "Read a UTF-8 text file from this project.",
  {
    file: z.string().describe("Relative file path from project root.")
  },
  async ({ file }) => {
    const targetFile = toProjectPath(file);
    const content = fs.readFileSync(targetFile, "utf8");

    return {
      content: [
        {
          type: "text",
          text: content
        }
      ]
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("Failed to start Stitch MCP server:", error);
  process.exit(1);
});