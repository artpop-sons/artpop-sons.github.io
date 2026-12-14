# ARTPOP & SONS — デザインガイドライン & 運用・改修ルール

本ドキュメントは、個人開発スタジオ **ARTPOP & SONS** の公式サイト（`https://artpop-sons.github.io/`）におけるデザインシステム、アセット運用、および今後の改修・メンテナンス時の必須ルールをまとめた公式ガイドラインです。  
AIエージェントおよび開発者は、本リポジトリ配下の HTML / CSS / JS / アセットを改修・追加する際、必ず本書の内容を踏襲してください。

---

## 1. サイト概要・デザインコンセプト

### 1.1 基本情報
- **サイト名**: ARTPOP & SONS — Independent Software Studio
- **公開URL**: `https://artpop-sons.github.io/`（GitHub Pages / リポジトリ: `artpop-sons/artpop-sons.github.io`、`main` ブランチ公開）
- **タグライン**: *Tailored Goods for Everyday Rhythm.*（「こんなのが欲しかった」を、自分の暮らしのリズムに馴染む仕立てに。）
- **クレジット表記**: `© 2026 ARTPOP & SONS`（全ページのフッターで統一）
- **収録プロダクト**:
  - `TRACK 01` — **W+**（ダブリュー・プラス）: 女子バスケ観戦＆データガイド（Web / iOS / iPadOS）
  - `TRACK 02` — **Kuu**（クー）: 16時間断食タイマー＆体重相関グラフアプリ（iOS）
  - `TRACK 03` — **avant**（アヴァン）: 契約中サブスク横断 映画・ドラマ検索アプリ（iOS）

### 1.2 デザインコンセプト・世界観
- **キーワード**: `"Comme des Garçons × Apple" French-Tech & 60s–80s Mods / Neo-Mods`
- **トーン＆マナー**:
  - **エディトリアル × テーラード**: レコードのライナーノーツやスイス・タイポグラフィの端正なグリッドを思わせる、余白を活かした静謐な構成。
  - **シャープで控えめな幾何学ディテール**:
    - カード・ボタン・入力フォーム・フロートボタンは原則角丸なし（`border-radius: 0` または最小限）＋ `1px` の繊細なヘアラインボーダー（`--hairline`）。
    - 画面最上端の `3px` レジメンタル／レーシングストライプ（`.mods-top-stripe`: ネイビー・オフホワイト・バーミリオンのトリコロール配色）や、見出し左のレジメンタルピル（`.hero-regimental-pill`）、ヘッダー右端の Mods ターゲット同心円（`.mods-target`）で控えめな遊び心を添える。
    - 絵文字や過度なグラデーション・ドロップシャドウは使わず、タイポグラフィの対比（クラシカルなセリフ体 × モダンなサンセリフ／モノスペース）と 2〜3px のアクセントラインで品格を作る。
  - **レコード針を落とすようなモーション**:
    - イージングは `--ease-needle: cubic-bezier(0.22, 1, 0.36, 1)` に統一し、スクロール連動の静かなフェードイン（`.reveal`）と滑らかなホバー挙動を行う。`prefers-reduced-motion: reduce` 時はアニメーションを必ず無効化する。

---

## 2. カラーパレット・タイポグラフィ・レイアウト規定

### 2.1 カラーパレット（CSS Custom Properties）

トップページ（`index.html`）およびサポート共通スタイル（`assets/support.css`）で以下の `:root` 変数を共通定義しています。原則としてハードコードせず、これらの変数を参照してください。

#### ベース・サーフェス・テキスト・罫線
| 変数名 | 値 | 用途 |
| --- | --- | --- |
| `--bg` | `#F8F8F6` | ページ全体のベース背景色（ウォーム・オフホワイト） |
| `--surface` | `#FFFFFF` | カード、フォームボックス、モーダル、Back-to-Top ボタン背景 |
| `--surface-tint` | `#F2F1EC` | 動画コンテナや補助エリアの控えめな地色 |
| `--ink` | `#141416` | メインテキスト、見出し、ブランドロゴ、選択時の強いコントラスト |
| `--ink-secondary` | `#49494F` | 本文、説明文、ナビゲーション通常時 |
| `--ink-muted` | `#7C7C85` | メタ情報、キッカー、キャプション、注記、プレースホルダー |
| `--hairline` | `rgba(20, 20, 22, 0.11)` | 標準の区切り線・カード枠線 |
| `--hairline-strong` | `rgba(20, 20, 22, 0.24)` | ホバー時の枠線、強調枠線、引用左線 |
| `--hairline-soft` | `rgba(20, 20, 22, 0.06)` | 軽微な内側区切り線 |

#### ブランド＆プロダクト別アクセントカラー（Restrained Tricolor / Mods Palette）
| プロダクト / 用途 | 変数名 | 値 | 備考 |
| --- | --- | --- | --- |
| **スタジオ基調 / W+** (`TRACK 01`) | `--navy` | `#1A2C50` | メインアクセント、プライマリボタン、テキスト選択背景 |
| | `--royal` | `#25488A` | W+ 補助・ホバー色 |
| | `--navy-soft` | `rgba(26, 44, 80, 0.06)` | 薄いティント背景 |
| **Kuu** (`TRACK 02`) | `--vermilion` | `#D94E24` | レジメンタル差し色、Kuu カード上端バー・ドット |
| | `--vermilion-deep` | `#A83A18` | Kuu タグライン文字色・深色アクセント（`index.html` でも `#A83A18` 使用） |
| | `--amber` | `#EA8C2A` | 補助アクセント（`index.html` 定義） |
| | `--vermilion-soft` | `rgba(217, 78, 36, 0.07)` | 薄いティント背景 |
| **avant** (`TRACK 03`) | `--forest` | `#1F5E43` | avant カード上端バー・ドット・タグライン |
| | `--forest-deep` | `#164732` | avant 深色アクセント（`support.css` 定義） |
| | `--forest-soft` | `rgba(31, 94, 67, 0.08)` | 薄いティント背景 |

- **サポートページのテーマ切替 (`assets/support.css`)**:
  - `<body data-theme="wplus">`（デフォルト: `--navy`）、`<body data-theme="kuu">`（`--vermilion`）、`<body data-theme="avant">`（`--forest`）により、`--accent` / `--accent-deep` / `--accent-soft` / `--accent-border` を自動切替します。

---

### 2.2 タイポグラフィ規定

Google Fonts より `Cormorant Garamond`（400/500/600、Regular & Italic）、`Inter`（300/400/500/600）、`Zen Kaku Gothic New`（400/500/700）を読み込み、以下の4系統で使い分けます。

| 変数名 | フォントスタック | 主な用途 |
| --- | --- | --- |
| `--font-serif` | `'Cormorant Garamond', 'Playfair Display', Georgia, serif` | ブランドロゴ、Hero タイトル、セクション見出し、プロダクト名 |
| `--font-sans` | `'Inter', 'Zen Kaku Gothic New', -apple-system, BlinkMacSystemFont, 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', sans-serif` | ナビリンク、バッジ、UIボタン矢印、英語ラベル |
| `--font-jp` | `'Zen Kaku Gothic New', 'Inter', -apple-system, BlinkMacSystemFont, 'Hiragino Sans', sans-serif` | ページ全体の本文、日本語見出し、タグライン、フォーム、ボタン |
| `--font-mono` | `ui-monospace, 'SF Mono', 'SFMono-Regular', Menlo, Consolas, monospace` | メタ情報、トラック番号（`TRACK 01`）、セクション番号、キャプション、フォーム英語ラベル |

#### 主要要素のタイポグラフィ基準
- **本文ベース (`body`)**:
  - `font-family: var(--font-jp)` / `line-height: 1.75`（サポートページは `1.78`） / `letter-spacing: 0.01em`
  - `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;`
- **ブランドロゴ (`.brand-logo`)**:
  - `font-family: var(--font-serif)` / `font-size: 21px`（560px以下 `18px`、768px以下 `nav.css` で `18.5px`） / `font-weight: 500` / `letter-spacing: 0.14em`（560px以下 `0.12em`）
  - **アンパサンド (`&`) の特別指定 (`.brand-logo .amp`)**: 必ず `font-style: italic; font-weight: 400; font-size: 1.18em; margin: 0 5px; line-height: 1;` を適用し、フッターでも同様に `&` をイタリック体にする。
- **Hero タイトル (`.hero-title`)**:
  - `font-family: var(--font-serif)` / `font-size: clamp(44px, 7.2vw, 86px)` / `font-weight: 400` / `line-height: 1.04` / `letter-spacing: -0.015em`（強調語 `<em>` はイタリック＋`var(--navy)`）
- **セクション見出し (`.section-title`)**:
  - `font-family: var(--font-serif)` / `font-size: clamp(30px, 4vw, 42px)` / `font-weight: 400` / `letter-spacing: 0.02em` / `line-height: 1.15`
- **プロダクト名 (`.product-name`)**:
  - `font-family: var(--font-serif)` / `font-size: clamp(36px, 4.5vw, 50px)` / `font-weight: 500` / `line-height: 1`
- **メタ・インデックス (`.hero-meta`, `.section-index`, `.product-catalogue`)**:
  - `font-family: var(--font-mono)` / `font-size: 11px`（モバイル `11.5px〜12px`） / `letter-spacing: 0.1em〜0.14em`
- **モバイル表示での可読性底上げ（`index.html` `@media (max-width: 768px)`）**:
  - スマホ閲覧時は本文・説明文・ボタン・タグ・モーダル内テキストを PC 比で `+1px〜+2px` 引き上げる（例: `.product-desc` `14px → 15.5px`、`.btn` `13px → 14.5px`、`.spec-tag` `11.5px → 13px`）。
  - フォーム入力欄（`.form-control`）は iOS Safari でのフォーカス時自動ズームを防ぐため、モバイルでは **`font-size: 16px`** を維持する。

---

### 2.3 レイアウト・レスポンシブ設計

- **コンテナ最大幅 (`--max-w`)**:
  - トップページ（`index.html`）: `1120px`
  - サポートページ（`assets/support.css`）: `980px`
- **左右パディング (`.wrap`, `.header-inner`)**:
  - デスクトップ: `32px` / タブレット（`<= 960px`）: `22px` / スマホ（`<= 768px`）: `20px` / 小型スマホ（`<= 560px`）: `18px`
- **スティッキーヘッダー (`.site-header`)**:
  - `position: sticky; top: 3px; z-index: 150;`（最上端 `3px` の `.mods-top-stripe` の直下）
  - 高さ: デスクトップ `68px` / モバイル（`<= 768px`） `60px`
  - 背景: `rgba(248, 248, 246, 0.86〜0.88)` + `backdrop-filter: blur(16px)`
- **主要ブレークポイント一覧**:
  - `<= 1200px`: 右端のスクロールプログレスレール（`.scroll-rail`）を非表示
  - `<= 960px`（`support.css` は `<= 900px`）: 2カラムグリッド（`.section-head`, `.product-card`, `.contact-grid`）や 3カラム（`.philosophy-grid`）を 1カラムへ切り替え、ヘッダー右の `.label-status` を非表示
  - `<= 768px`（`assets/nav.css` 共通）: インラインナビをハンバーガーメニュー（`.nav-toggle`）＋ドロップダウンパネルへ切り替え。ロゴマークを `26×26px`、モバイル用フォントサイズを適用
  - `<= 560px`: 余白圧縮、`.product-actions` を縦並び全幅、iPhoneモック幅を `246px → 224px` へ縮小
- **ダークモード対応**:
  - **なし（ライトモード専用設計）**。紙面・レコードジャケットのようなウォームアイボリー（`#F8F8F6`）基調をブランドアイデンティティとしているため、`prefers-color-scheme: dark` による自動反転は行わない。`<meta name="theme-color" content="#F8F8F6" />` を全ページで固定する。
- **Back to Top ボタン (`.back-to-top` / `index.html`)**:
  - 右下固定（デスクトップ `right: 22px; bottom: 26px;`、モバイル `right: 16px; bottom: calc(20px + env(safe-area-inset-bottom, 0px));`）、`44×44px` スクエア、上端 `2.5px` にネイビー×バーミリオンのレジメンタルライン、細身の直線的な上向き矢印 SVG。`scrollY > 360` で表示し、タップで最上部へスムーズスクロール。

---

## 3. ロゴ・アセット運用ルール

### 3.1 ロゴバリエーションとマスターデータ
マスター素材は `original_data/` 配下に保管されています（※Web公開用の配信画像としては直接参照せず、用途別に最適化した派生画像を使用すること）。

1. **サークルフレーム付き「AS」モノグラム**（元データ: `original_data/artpop_logo.jpeg` / `2048×2048`）
   - 特徴: 左上・右下に微細なスリットを持つ不連続サークル内に、セリフ体の `A` と `S` が絡み合うモノグラム。
   - **ヘッダー用派生画像**: `assets/images/brand-logo-mark.png`（`96×96` PNG・背景透過・インク色 `#141416`）
     - 全ページ（トップ＋サブページ）の `<a class="brand-logo">` 左横に配置。
     - 表示サイズ: デスクトップ `30×30px` / モバイル（`<= 768px`）`26×26px`（最小表示サイズ目安 `24px` 以上）。
     - テキスト（`.brand-logo-text`）との間隔: デスクトップ `gap: 10px` / モバイル `gap: 8px`。必ず `align-items: center` で垂直中央揃えとする。
     - `<a>` に `aria-label` を付与し、`<img>` 自体は装飾扱いとして `alt=""` とする。
   - **favicon / アプリアイコン用派生画像**（オフホワイト背景 `#F8F8F6`＋黒インクでライト／ダークタブ双方の視認性を確保）:
     - `favicon.ico`（16×16 / 32×32 / 48×48 マルチサイズ）
     - `assets/images/favicon-32x32.png`（32×32）
     - `assets/images/favicon-192x192.png`（192×192）
     - `assets/images/apple-touch-icon.png`（180×180、iOSホーム画面用・余白やや広め）
2. **「ARTPOP & SONS」組み合わせ版（縦組みロックアップ）**（元データ: `original_data/artpop_logo_text.jpeg`）
   - 上段に「AS」モノグラム、下段に `ARTPOP & SONS`（`&` イタリック調）を配した縦組み版。OGP画像や名刺・資料・単独のブランドビジュアル用途に使用し、高さの限られる Web ヘッダーには使用しない。
3. **アイソレーション（保護領域）と禁止事項**:
   - モノグラム周囲には最低でもマーク径の 10〜15% 以上のクリアスペースを確保する（ヘッダー内では `gap: 8px〜10px`、ヘッダー上下の余白で確保）。
   - 縦横比の変形、過度なシャドウ付与、ブランドカラー以外の色への任意着色、低コントラスト背景への透過配置は禁止。

### 3.2 各アプリ紹介セクション・サポートページの統一ルール

#### トップページ（`index.html`）のプロダクトカード（`.product-card`）
新しいアプリ（`TRACK 04` 以降）を追加・改修する際は、以下の構成と順序を厳守すること。
1. **上端アクセントライン**: `.product-card::before`（高さ `2px`）にプロダクト固有カラーを設定（`--navy` / `--vermilion` / `--forest` 等）。
2. **カタログ行 (`.product-catalogue`)**: 左に `PLAYLIST — TRACK XX ： アプリ名 -読み`、右にプラットフォームバッジ（`.product-badge` + 色付きドット、Android非対応時は `.product-badge--muted`）。
3. **見出し (`.product-header`)**: `Cormorant Garamond` のアプリ名（`.product-name`）＋ カタカナ読み（`.product-reading`）。
4. **コピー**: テーマ色の太字タグライン（`.product-tagline`）→ 概要文（`.product-desc`）。必要に応じて限定機能モーダル起動トリガー（`.product-callout-trigger`）。
5. **特徴タグ (`.product-tags`)**: `.spec-tag` を 4〜5 個程度（簡潔な名詞句）。
6. **フッターアクション (`.product-footer`)**:
   - プライマリ行（`.product-actions`）: Webリンクまたは App Store リンク／準備中ボタン。
   - 料金注記（`.product-pricing`）: 左 2px ボーダー付きで料金・課金有無を明記（例: `無料（アプリ内課金なし・すべての機能をお使いいただけます）`）。
   - セカンダリ行（`.product-actions--secondary`）: サポートページへのリンクボタン（`.btn.btn--outline`）。文言は必ず **`サポート・プライバシーポリシー →`** に統一する。
7. **右カラム（`.product-stage`）**: iPhone モックアップ（`.iphone-frame` / `aspect-ratio: 1206 / 2622`）＋ カルーセル（`data-carousel`）＋ `Interface Preview — アプリ名 (01 / 03)` キャプション。

#### サポートページ（`<app>/index.html`）
- 各アプリフォルダ（`wplus/`, `kuu/`, `avant/`）に `index.html` とアプリアイコン `icon.png`（`72×72` 表示）を配置。
- 共通 CSS（`../assets/support.css`, `../assets/nav.css`）と共通 JS（`../assets/nav.js`）を読み込み、`<body data-theme="<app>">` でアクセントカラーを切り替える。
- Contact セクションのサブリンク（`.contact-sublinks`）も全アプリ統一で **`<アプリ名> サポート・プライバシーポリシー →`** とする。

### 3.3 画像・動画アセットの最適化ルール
- **アプリスクリーンショット**:
  - 元の iPhone フル解像度 PNG（1206×2622 / 400KB〜2MB）をそのまま置かないこと。
  - 表示幅（224〜246px）の約 2.5 倍の Retina 解像度である **横幅 `600px`（`600×1304`）の WebP 形式**（`quality=84` 目安、1枚あたり 40〜100KB 以下）に変換して `assets/images/` へ配置する。
  - `<img>` タグには `width="600" height="1304" loading="lazy" decoding="async"` を付与する。
- **元素材ファイルの扱い**:
  - `original_data/` やローカル作業用の高解像度原本は公開リポジトリへ不要にコミットせず、配信用に最適化したアセットのみを Git 管理する。

---

## 4. 改修・メンテナンス時の必須注意事項（重要）

### 4.1 キャッシュバスティング（バージョンパラメータ更新）の徹底【最重要】
GitHub Pages は静的ファイル（`.css` / `.js` 等）をキャッシュ配信するため、HTML だけ更新して外部 CSS / JS が古いキャッシュのまま読み込まれると、レイアウト崩れ（例: ヘッダーロゴの位置ずれ等）を引き起こします。

- **必須ルール**:
  - `assets/support.css`、`assets/nav.css`、`assets/nav.js` などの外部静的ファイルを**新規作成・修正した際は、それらを読み込んでいるすべての HTML ファイル内の参照パスに付与するクエリパラメータを `?v=yyyymmddhhmm`（修正日時の年4桁＋月2桁＋日2桁＋時2桁＋分2桁、例: `../assets/support.css?v=202612142153`）の形式に必ず更新すること**。
  - 現在対象となる全 HTML ファイル（4ファイル）:
    1. `index.html`（参照: `assets/nav.css`, `assets/nav.js`）
    2. `wplus/index.html`（参照: `../assets/support.css`, `../assets/nav.css`, `../assets/nav.js`）
    3. `kuu/index.html`（参照: `../assets/support.css`, `../assets/nav.css`, `../assets/nav.js`）
    4. `avant/index.html`（参照: `../assets/support.css`, `../assets/nav.css`, `../assets/nav.js`）
  - **更新漏れ防止チェック**: 改修完了・コミット前に、全 HTML 内の `<link rel="stylesheet" ...>` および `<script src="...">` を横断検索（`grep` 等）し、修正したファイルの `?v=` がすべて最新のタイムスタンプへ統一されていることを必ず確認すること。

### 4.2 既存の CSS 設計・クラス命名規則の尊重
- トップページ（`index.html`）は単一ファイル完結（インライン `<style>` + 共通 `assets/nav.css`）、サポートページは共通外部ファイル（`assets/support.css` + `assets/nav.css`）という分離構造を維持すること。
- 新規スタイルを追加する際は既存の `:root` 変数（カラー・フォント・`--ease-needle`・`--max-w`）および共通クラス（`.btn`, `.btn--navy`, `.btn--outline`, `.product-badge`, `.spec-tag`, `.reveal` 等）を優先的に再利用し、既存クラスの意味や余白バランスを破壊しないこと。
- ヘッダー関連（`.site-header`, `.brand-logo`, `.nav-toggle`, `.site-nav`）を変更する際は、`index.html`・`assets/support.css`・`assets/nav.css` の3箇所の整合性（特に `max-width: 768px` と `max-width: 560px` の競合）を必ず確認すること。

### 4.3 外部リンク・App Store / GitHub Pages・計測連携時の注意
- **相対パス・リンク切れ防止**:
  - トップページ（`/`）→ サブページは `wplus/`, `kuu/`, `avant/`。
  - サブページ（`/<app>/`）→ トップページは `../`、共通アセットは `../assets/...`、favicon は `../favicon.ico` および `../assets/images/...` を使用し、ルートからの深さに注意してリンク切れを起こさないこと。
  - `W+` の Web版リンク（`https://artpop-sons.github.io/w/`）は別リポジトリ公開のため絶対URLを維持する。
- **App Store 公開時の差し替え箇所**:
  - 現在「準備中 / Coming Soon」となっているボタン（`#wplusComingSoonBtn`, `#kuuComingSoonBtn`, `#avantComingSoonBtn`）を App Store リンクへ差し替える際は、`index.html` のボタン要素（`<button>` → `<a href="..." target="_blank" rel="noopener noreferrer">`）と、対応する `<script>` 内のトースト表示ハンドラ、および各 `<app>/index.html` の記載を同時に更新すること。
- **外部連携・SEO 資産の維持**:
  - **Google Analytics (GA4)**: 全 HTML の `<head>` 冒頭に設置済みのタグ（`G-KETK8KJZL7`）を削除・改変しないこと。
  - **お問い合わせフォーム**: `index.html` の Formspree エンドポイント（`https://formspree.io/f/xgayabkr`）と非同期送信処理を維持すること。
  - **Search Console / SEO**: `googlebcc4ad433bbafac4.html`、`robots.txt`、`.nojekyll` を削除しないこと。新規サブページを追加した場合は `sitemap.xml` に URL と `<lastmod>` を追記すること。
- **Git 運用**:
  - リモート（`origin/main`）と同期する際は、プッシュ前に `git pull --rebase origin main` で最新状態を取り込んでからプッシュすること。
