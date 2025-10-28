# GitHub Personal Access Token 作成手順

## 🔐 認証が必要です

ローカルのファイルをGitHubにプッシュするには、Personal Access Tokenが必要です。

---

## 📝 ステップ1: GitHubでTokenを作成

### 1-1. GitHub設定ページにアクセス

1. **GitHubページで右上のプロフィール画像をクリック**
2. **「Settings」を選択**

または、直接アクセス：
**https://github.com/settings/profile**

### 1-2. Developer settings に移動

1. 左サイドバーの一番下をスクロール
2. **「Developer settings」**をクリック

### 1-3. Personal access tokens の作成

1. **「Personal access tokens」**をクリック
2. **「Tokens (classic)」**を選択
3. **「Generate new token」**→**「Generate new token (classic)」**をクリック

### 1-4. Token の設定

1. **Note**（名前）: `mely-shift-calendar`（任意）
2. **Expiration**（有効期限）: `90 days` または `No expiration`を選択
3. **Scopes**（権限）: 
   - ✅ **`repo`** にチェックを入れる（これが重要！）
     - これにより、すべてのリポジトリへの読み書きが可能になります
4. ページを一番下までスクロール
5. **「Generate token」**ボタンをクリック

### 1-5. Token をコピー

⚠️ **重要**: 表示されたトークンを**必ずコピーして保存**してください
- 例: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`
- この画面を離れると、二度と表示されません！

---

## 🚀 ステップ2: ローカルファイルをプッシュ

Tokenを取得したら、以下のコマンドを実行してください：

### 方法1: ターミナルで直接実行

```bash
cd "/Users/kanji/Downloads/melyシフトカレンダー反映システム"
git push -u origin main
```

認証が求められたら：
- **Username**: `kanjinagahisa`
- **Password**: 作成したPersonal Access Token（プレーンテキストの`ghp_...`）

---

## 🎯 次のステップ

プッシュが完了したら：
1. GitHubページをリロード
2. すべてのファイルが表示されることを確認
3. Vercelデプロイ手順に進む

