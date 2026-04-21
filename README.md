# Watson Discovery MCP Server

Watson Discovery検索APIを利用するためのModel Context Protocol (MCP)サーバーです。

## 機能

このMCPサーバーは以下のツールを提供します：

### 1. search_watson_discovery
Watson Discoveryで検索を実行します。

**パラメータ：**
- `query` (必須): 検索クエリ文字列
- `count` (オプション): 返す結果の数（デフォルト: 10、最大: 100）
- `offset` (オプション): 結果のオフセット（デフォルト: 0）
- `natural_language_query` (オプション): 自然言語クエリ（queryの代わりに使用可能）
- `filter` (オプション): Discovery Query Language式でフィルタリング
- `aggregation` (オプション): 集計クエリ
- `return_fields` (オプション): 返すフィールドのリスト
- `passages` (オプション): パッセージを含めるかどうか（デフォルト: false）
- `passages_count` (オプション): 返すパッセージの数（1-100）
- `passages_characters` (オプション): 各パッセージの文字数（50-2000）
- `highlight` (オプション): 検索語をハイライトするかどうか
- `spelling_suggestions` (オプション): スペル修正候補を含めるかどうか
- `table_results` (オプション): テーブル結果を含めるかどうか
- `suggested_refinements` (オプション): 推奨される絞り込みを含めるかどうか

### 2. list_collections
プロジェクト内のコレクション一覧を取得します。

### 3. get_project_info
プロジェクト情報を取得します。

## セットアップ

### 1. 依存関係のインストール

```bash
cd /Users/jiwasaki/Documents/IBM\ Bob/MCP/watson-discovery-server
npm install
```

### 2. ビルド

```bash
npm run build
```

### 3. Watson Discovery認証情報の取得

IBM Cloudコンソールから以下の情報を取得してください：

1. **API Key**: IBM Cloud APIキー
   - IBM Cloudダッシュボード → 管理 → アクセス(IAM) → APIキー
   
2. **Service URL**: Watson DiscoveryサービスのURL
   - Watson Discoveryインスタンスの管理ページから確認
   - 例: `https://api.us-south.discovery.watson.cloud.ibm.com`
   
3. **Project ID**: Watson DiscoveryプロジェクトのID
   - Watson Discoveryコンソールのプロジェクト設定から確認

### 4. MCP設定ファイルの更新

`~/.bob/settings/mcp_settings.json`を編集して、以下のプレースホルダーを実際の値に置き換えてください：

```json
{
  "mcpServers": {
    "watson-discovery": {
      "command": "node",
      "args": [
        "/Users/jiwasaki/Documents/IBM Bob/MCP/watson-discovery-server/build/index.js"
      ],
      "env": {
        "WATSON_DISCOVERY_API_KEY": "YOUR_API_KEY_HERE",
        "WATSON_DISCOVERY_URL": "YOUR_SERVICE_URL_HERE",
        "WATSON_DISCOVERY_PROJECT_ID": "YOUR_PROJECT_ID_HERE"
      }
    }
  }
}
```

### 5. Bobの再起動

設定を反映させるため、Bobを再起動してください。

## 使用例

### 基本的な検索

```
Watson Discoveryで「人工知能」について検索してください
```

### パッセージ付き検索

```
Watson Discoveryで「機械学習」について検索し、関連するパッセージも表示してください
```

### フィルタリング付き検索

```
Watson Discoveryで2023年以降のドキュメントから「クラウド」について検索してください
```

## トラブルシューティング

### 認証エラー

環境変数が正しく設定されているか確認してください：
- `WATSON_DISCOVERY_API_KEY`
- `WATSON_DISCOVERY_URL`
- `WATSON_DISCOVERY_PROJECT_ID`

### ビルドエラー

依存関係を再インストールしてください：

```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 開発

### ソースコードの編集

`src/index.ts`を編集後、以下のコマンドでビルドしてください：

```bash
npm run build
```

### 新しいツールの追加

`src/index.ts`に新しい`server.tool()`呼び出しを追加してください。

## ライセンス

ISC

## 作成者

IBM Bob MCP Server