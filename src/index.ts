#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import DiscoveryV2 from "ibm-watson/discovery/v2.js";
import { IamAuthenticator } from "ibm-watson/auth/index.js";

// 環境変数から設定を取得
const WATSON_DISCOVERY_API_KEY = process.env.WATSON_DISCOVERY_API_KEY;
const WATSON_DISCOVERY_URL = process.env.WATSON_DISCOVERY_URL;
const WATSON_DISCOVERY_PROJECT_ID = process.env.WATSON_DISCOVERY_PROJECT_ID;

if (!WATSON_DISCOVERY_API_KEY) {
  throw new Error('WATSON_DISCOVERY_API_KEY environment variable is required');
}
if (!WATSON_DISCOVERY_URL) {
  throw new Error('WATSON_DISCOVERY_URL environment variable is required');
}
if (!WATSON_DISCOVERY_PROJECT_ID) {
  throw new Error('WATSON_DISCOVERY_PROJECT_ID environment variable is required');
}

// Watson Discovery クライアントの初期化
const discovery = new DiscoveryV2({
  version: '2023-03-31',
  authenticator: new IamAuthenticator({
    apikey: WATSON_DISCOVERY_API_KEY,
  }),
  serviceUrl: WATSON_DISCOVERY_URL,
});

// MCPサーバーの作成
const server = new McpServer({
  name: "watson-discovery-server",
  version: "1.0.0"
});

// Watson Discovery検索ツールの追加
server.tool(
  "search_watson_discovery",
  {
    query: z.string().describe("検索クエリ文字列"),
    count: z.number().min(1).max(100).optional().describe("返す結果の数（デフォルト: 10）"),
    offset: z.number().min(0).optional().describe("結果のオフセット（デフォルト: 0）"),
    natural_language_query: z.string().optional().describe("自然言語クエリ（queryの代わりに使用可能）"),
    filter: z.string().optional().describe("結果をフィルタリングするためのDiscovery Query Language式"),
    aggregation: z.string().optional().describe("集計クエリ"),
    return_fields: z.array(z.string()).optional().describe("返すフィールドのリスト"),
    passages: z.boolean().optional().describe("パッセージを含めるかどうか（デフォルト: false）"),
    passages_count: z.number().min(1).max(100).optional().describe("返すパッセージの数"),
    passages_characters: z.number().min(50).max(2000).optional().describe("各パッセージの文字数"),
    highlight: z.boolean().optional().describe("検索語をハイライトするかどうか（デフォルト: false）"),
    spelling_suggestions: z.boolean().optional().describe("スペル修正候補を含めるかどうか（デフォルト: false）"),
    table_results: z.boolean().optional().describe("テーブル結果を含めるかどうか（デフォルト: false）"),
    suggested_refinements: z.boolean().optional().describe("推奨される絞り込みを含めるかどうか（デフォルト: false）"),
  },
  async (params) => {
    try {
      // 検索パラメータの構築
      const searchParams: any = {
        projectId: WATSON_DISCOVERY_PROJECT_ID,
        count: params.count || 10,
        offset: params.offset || 0,
      };

      // クエリパラメータの設定
      if (params.natural_language_query) {
        searchParams.naturalLanguageQuery = params.natural_language_query;
      } else if (params.query) {
        searchParams.naturalLanguageQuery = params.query;
      }

      // オプションパラメータの設定
      if (params.filter) {
        searchParams.filter = params.filter;
      }
      if (params.aggregation) {
        searchParams.aggregation = params.aggregation;
      }
      if (params.return_fields && params.return_fields.length > 0) {
        searchParams._return = params.return_fields.join(',');
      }
      if (params.passages !== undefined) {
        searchParams.passages = {
          enabled: params.passages,
          count: params.passages_count || 10,
          characters: params.passages_characters || 400,
        };
      }
      if (params.highlight !== undefined) {
        searchParams.highlight = params.highlight;
      }
      if (params.spelling_suggestions !== undefined) {
        searchParams.spellingSuggestions = params.spelling_suggestions;
      }
      if (params.table_results !== undefined) {
        searchParams.tableResults = {
          enabled: params.table_results,
        };
      }
      if (params.suggested_refinements !== undefined) {
        searchParams.suggestedRefinements = {
          enabled: params.suggested_refinements,
        };
      }

      // Watson Discovery APIを呼び出し
      const response = await discovery.query(searchParams);

      // 結果を整形（存在するプロパティのみ含める）
      const results: any = {
        matching_results: response.result.matching_results,
        results: response.result.results,
      };
      
      // オプションのプロパティを安全に追加
      if (response.result.aggregations) {
        results.aggregations = response.result.aggregations;
      }
      if (response.result.passages) {
        results.passages = response.result.passages;
      }
      if ((response.result as any).suggested_refinements) {
        results.suggested_refinements = (response.result as any).suggested_refinements;
      }
      if ((response.result as any).spelling_suggestions) {
        results.spelling_suggestions = (response.result as any).spelling_suggestions;
      }
      if ((response.result as any).table_results) {
        results.table_results = (response.result as any).table_results;
      }

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(results, null, 2),
          },
        ],
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: `Watson Discovery API error: ${error.message || JSON.stringify(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

// コレクション一覧取得ツールの追加
server.tool(
  "list_collections",
  {},
  async () => {
    try {
      const response = await discovery.listCollections({
        projectId: WATSON_DISCOVERY_PROJECT_ID,
      });

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(response.result.collections, null, 2),
          },
        ],
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: `Watson Discovery API error: ${error.message || JSON.stringify(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

// プロジェクト情報取得ツールの追加
server.tool(
  "get_project_info",
  {},
  async () => {
    try {
      const response = await discovery.getProject({
        projectId: WATSON_DISCOVERY_PROJECT_ID,
      });

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(response.result, null, 2),
          },
        ],
      };
    } catch (error: any) {
      return {
        content: [
          {
            type: "text",
            text: `Watson Discovery API error: ${error.message || JSON.stringify(error)}`,
          },
        ],
        isError: true,
      };
    }
  }
);

// サーバーの起動
const transport = new StdioServerTransport();
await server.connect(transport);
console.error('Watson Discovery MCP server running on stdio');

// Made with Bob
