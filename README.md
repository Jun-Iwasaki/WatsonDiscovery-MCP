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

### 前提条件

- Node.js v16以上
- npm
- Watson Discoveryインスタンス（IBM Cloud）

### 1. プロジェクトの取得

#### 方法A: Gitからクローン（推奨）

```bash
# HTTPSでクローン
git clone https://github.com/Jun-Iwasaki/WatsonDiscovery-MCP.git
cd WatsonDiscovery-MCP

# またはSSHでクローン（SSH鍵設定済みの場合）
git clone git@github.com:Jun-Iwasaki/WatsonDiscovery-MCP.git
cd WatsonDiscovery-MCP
```

#### 方法B: 既存のプロジェクトをコピー

既存の環境からプロジェクトフォルダをコピーします：

```bash
# 例：元の環境から新しい環境へコピー
cp -r /path/to/watson-discovery-server /new/location/
cd /new/location/watson-discovery-server
```

### 2. 依存関係のインストール

```bash
npm install
```

### 3. ビルド

```bash
npm run build
```

### 4. Watson Discovery認証情報の取得

IBM Cloudコンソールから以下の情報を取得してください：

1. **API Key**: IBM Cloud APIキー
   - IBM Cloudダッシュボード → 管理 → アクセス(IAM) → APIキー
   
2. **Service URL**: Watson DiscoveryサービスのURL
   - Watson Discoveryインスタンスの管理ページから確認
   - 例: `https://api.us-south.discovery.watson.cloud.ibm.com`
   
3. **Project ID**: Watson DiscoveryプロジェクトのID
   - Watson Discoveryコンソールのプロジェクト設定から確認

### 5. MCP設定ファイルの更新

#### Bob AIで使用する場合

`~/.bob/settings/mcp_settings.json`を編集：

```json
{
  "mcpServers": {
    "watson-discovery": {
      "command": "node",
      "args": [
        "/path/to/watson-discovery-server/build/index.js"
      ],
      "env": {
        "WATSON_DISCOVERY_API_KEY": "YOUR_API_KEY_HERE",
        "WATSON_DISCOVERY_URL": "YOUR_SERVICE_URL_HERE",
        "WATSON_DISCOVERY_PROJECT_ID": "YOUR_PROJECT_ID_HERE"
      },
      "disabled": false,
      "alwaysAllow": [],
      "disabledTools": []
    }
  }
}
```

#### Claude Desktop Appで使用する場合

**macOS:**
`~/Library/Application Support/Claude/claude_desktop_config.json`を編集：

**Windows:**
`%APPDATA%\Claude\claude_desktop_config.json`を編集：

```json
{
  "mcpServers": {
    "watson-discovery": {
      "command": "node",
      "args": [
        "/path/to/watson-discovery-server/build/index.js"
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

⚠️ **重要**: `args`配列内のパスは、実際のプロジェクトの場所に合わせて変更してください。

### 6. アプリケーションの再起動

設定を反映させるため、Bob AIまたはClaude Desktop Appを再起動してください。

## 別環境への移植

### Git経由での移植（推奨）

#### 1. GitHubへのプッシュ（初回のみ）

```bash
cd /path/to/watson-discovery-server

# Gitリポジトリの初期化（まだの場合）
git init
git add .
git commit -m "Initial commit"

# リモートリポジトリの追加
git remote add origin https://github.com/YOUR_USERNAME/watson-discovery-mcp.git

# プッシュ（Personal Access Token使用）
git push -u origin main
```

**GitHub 2要素認証の設定:**

1. GitHubで Personal Access Token (PAT) を作成：
   - https://github.com/settings/tokens
   - "Generate new token (classic)" をクリック
   - Scopes: `repo` にチェック
   - トークンをコピーして保存

2. 認証方法の選択：

   **方法A: SSH認証（推奨）**
   ```bash
   # SSH鍵の生成
   ssh-keygen -t ed25519 -C "your_email@example.com"
   
   # 公開鍵をGitHubに追加
   cat ~/.ssh/id_ed25519.pub
   # GitHubの Settings → SSH and GPG keys → New SSH key に貼り付け
   
   # リモートURLをSSHに変更
   git remote set-url origin git@github.com:YOUR_USERNAME/watson-discovery-mcp.git
   ```

   **方法B: HTTPS + Personal Access Token**
   ```bash
   # プッシュ時にトークンを使用
   git push -u origin main
   # Username: YOUR_USERNAME
   # Password: YOUR_PERSONAL_ACCESS_TOKEN
   ```

#### 2. 新しい環境でのクローン

```bash
# 新しい環境で
git clone https://github.com/YOUR_USERNAME/watson-discovery-mcp.git
cd watson-discovery-mcp
npm install
npm run build
```

### 直接コピーでの移植

```bash
# プロジェクトフォルダを圧縮
tar -czf watson-discovery-server.tar.gz watson-discovery-server/

# 新しい環境に転送後、解凍
tar -xzf watson-discovery-server.tar.gz
cd watson-discovery-server
npm install
npm run build
```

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

### Git認証エラー

**エラー: "Authentication failed"**

Personal Access Tokenを使用してください：
```bash
# HTTPS URLにトークンを含める
git remote set-url origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/watson-discovery-mcp.git

# または、SSH認証に切り替え
git remote set-url origin git@github.com:YOUR_USERNAME/watson-discovery-mcp.git
```

**エラー: "Permission denied (publickey)"**

SSH鍵をGitHubに追加してください：
```bash
# 公開鍵を表示
cat ~/.ssh/id_ed25519.pub

# GitHubの Settings → SSH and GPG keys に追加
```

### Node.jsバージョンエラー

Node.js v16以上が必要です：
```bash
# バージョン確認
node --version

# 必要に応じてNode.jsをアップデート
# macOS (Homebrew使用)
brew upgrade node

# または nvm使用
nvm install 18
nvm use 18
```

## 開発

### ソースコードの編集

`src/index.ts`を編集後、以下のコマンドでビルドしてください：

```bash
npm run build
```

### 新しいツールの追加

`src/index.ts`に新しい`server.tool()`呼び出しを追加してください。

### デバッグ

```bash
# ビルド後、直接実行してテスト
node build/index.js
```

## プロジェクト構造

```
watson-discovery-server/
├── src/
│   └── index.ts          # メインサーバー実装
├── build/                # ビルド出力（自動生成）
│   └── index.js
├── node_modules/         # 依存関係（自動生成）
├── package.json          # プロジェクト設定
├── tsconfig.json         # TypeScript設定
├── .gitignore           # Git除外設定
└── README.md            # このファイル
```

## ライセンス

ISC

## 作成者

IBM Bob MCP Server

## サポート

問題が発生した場合は、GitHubのIssuesセクションで報告してください。