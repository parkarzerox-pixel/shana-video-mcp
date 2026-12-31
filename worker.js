// Shana MCP deployment update
import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer() {
  const server = new McpServer({
    name: "Shana Video MCP",
    version: "1.0.0"
  });

  server.registerTool(
    "shana_status",
    {
      description: "Check Shana MCP server status"
    },
    async () => ({
      content: [
        {
          type: "text",
          text: "Shana Video MCP is online!"
        }
      ]
    })
  );

  server.registerTool(
    "create_video_prompt",
    {
      description: "Create a video generation prompt",
      inputSchema: {
        idea: z.string(),
        duration: z.number().min(1).max(60).optional()
      }
    },
    async ({ idea, duration }) => ({
      content: [
        {
          type: "text",
          text: `Idea: ${idea}\nDuration: ${duration ?? 15} seconds\nStyle: cinematic, realistic, vertical 9:16.`
        }
      ]
    })
  );

  return server;
}

const handler = createMcpHandler(createServer);

export default {
  fetch(request, env, ctx) {
    return handler(request, env, ctx);
  }
};
