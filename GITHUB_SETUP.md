# GitHubアップロード手順（詳細版）

## 現在の状況

✅ Gitリポジトリを初期化しました  
✅ ファイルをコミットしました  
✅ ブランチ名を`main`に変更しました

次のステップ：GitHubにアップロードします

---

## ステップ1: GitHubでリポジトリを作成

### 1-1. GitHubにアクセス
**https://github.com** にアクセスして、アカウントにログインしてください。

### 1-2. 新しいリポジトリを作成
1. 画面右上の「**+**」ボタンをクリック
2. 「**New repository**」を選択
3. 以下の情報を入力：
   - **Repository name**: `mely-shift-calendar`（任意の名前でOK）
   - **Description**: `シフト表をGoogleカレンダーに追加するアプリ`（任意）
   - **Public** または **Private** を選択（どちらでもOK）
   - ⚠️ **「Initialize this repository with a README」にチェックしない**（既にファイルがあるため）
4. 「**Create repository**」ボタンをクリック

### 1-3. リポジトリのURLを確認
作成後、以下のようなURLが表示されます：
```
https://github.com/YOUR_USERNAME/mely-shift-calendar.git
```
このURLをメモしておいてください。

---

## ステップ2: ローカルルのファイルをGitHubにプッシュ

### 2-1. ターミナルでコマンドを実行

以下のコマンドを順番に実行してください（`YOUR_USERNAME`をあなたのGitHubユーザー名に置き換えてください）：

```bash
cd "/Users/kanji/Downloads/melyシフトカレンダー反映システム"

# GitHubリポジトリをリモートに追加
git remote add origin https://github.com/YOUR_USERNAME/mely-shift-calendar.git

# ファイルをプッシュ
git push -u origin main
```

### 2-2. 認証が必要な場合

GitHubへのプッシュ時にユーザー名とパスワード（またはトークン）を求められます：

- **ユーザー名**: あなたのGitHubユーザー名
- **パスワード**: 個人アクセストークン（GitHub設定で作成）

> 💡 パスワードの代わりに Personal Access Token を使用します  
> 作成方法：GitHub → Settings → Developer settings → Personal access tokens → Generate new token

---

## ステップ3: 確認

GitHubのリポジトリページをリロードすると、すべてのファイルが表示されているはずです。

---

## トラブルシューティング

### エラー: "repository not found"
→ リポジトリURLが間違っています。再度確認してください。

### エラー: "authentication failed"
→ GitHubの認証情報を確認してください。Personal Access Tokenを使用しているか確認してください。

### エラー: "remote origin already exists"
→ 既にリモートが設定されています。以下で削除してから再設定：
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/mely-shift-calendar.git
```

---

## 次のステップ

GitHubへのアップロードが完了したら：
→ `Vercelデプロイ手順.md` を参照してください

