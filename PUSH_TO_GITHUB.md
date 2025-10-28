# GitHubにファイルをプッシュ

## 🔐 トークン情報
Personal Access Token: `ghp_[YOUR_TOKEN_HERE]`
（これは安全に保存されています）

## 🚀 次のステップ

以下のコマンドをターミナルで実行してください。

### 方法1: Gitに直接設定（推奨）

```bash
cd "/Users/kanji/Downloads/melyシフトカレンダー反映システム"

# 認証情報を保存
git config credential.helper store

# プッシュ（認証を求められたらトークンを入力）
git push -u origin main
```

認証が求められたら：
- **Username**: `kanjinagahisa`
- **Password**: `[YOUR_TOKEN]`

### 方法2: URLにトークンを直接埋め込む

```bash
cd "/Users/kanji/Downloads/melyシフトカレンダー means システム"

git remote set-url origin https://kanjinagahisa:[YOUR_TOKEN]@github.com/kanjinagahisa/mely-shift-calendar.git

git push -u origin main
```

この方法なら認証を求められません。

## ✅ プッシュ完了後の確認

GitHubページ（https://github.com/kanjinagahisa/mely-shift-calendar）をリロードして、すべてのファイルが表示されていることを確認してください。

## 📝 次のステップ

プッシュ完了後、Vercelデプロイに進みます！

表现为

