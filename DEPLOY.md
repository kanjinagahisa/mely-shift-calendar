# デプロイ手順

## オプション1: Vercelにデプロイ（推奨・無料）

Vercelは無料で使用でき、恒久的なURLが提供されます。

### デプロイ手順

1. **GitHubにプッシュ**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Vercelに接続**
   - https://vercel.com にアクセス
   - GitHubでログイン
   - "New Project" をクリック
   - リポジトリを選択
   - 設定を確認して "Deploy" をクリック
   - 完了すると `https://your-project-name.vercel.app` のURLが生成されます

3. **スマホで使用**
   - スマホのブラウザで生成されたURLを開く
   - ブラウザのメニューから「ホーム画面に追加」
   - 羊のアイコンがホーム画面に表示される
   - タップするだけでアプリが起動

### メリット
- ✅ 無料
- ✅ HTTPS自動設定
- ✅ 世界中からアクセス可能
- ✅ 更新は自動反映
- ✅ パフォーマンス最適化済み

---

## オプション2: ローカルネットワーク経由（開発用）

同一Wi-Fi環境下のスマホからアクセスできます。

### 手順

1. **パソコンのIPアドレスを確認**
```bash
# macOS
ipconfig getifaddr en0

# または
ifconfig | grep "inet "
```

2. **Next.jsをネットワーク公開モードで起動**
```bash
npm run dev -- -H 0.0.0.0
```

3. **スマホでアクセス**
   - スマホを同じWi-Fiに接続
   - ブラウザで `http://192.168.x.x:3000` にアクセス
   - ホーム画面に追加して使用

### 注意点
- ⚠️ パソコンが起動している必要がある
- ⚠️ 同じWi-Fiネットワークに接続している必要がある
- ⚠️ IPアドレスが変わる可能性がある

---

## オプション3: その他のホスティング

- **Netlify** - Vercelと同様に無料デプロイ可能
- **GitHub Pages** - 静的サイトのホスティング
- **自社サーバー** - 独自ドメイン使用可能

---

## 推奨：Vercelデプロイ

プロダクション用途であれば、Vercelへのデプロイを強く推奨します。
恒久的なURLで、いつでもどこからでもアクセスできます。

