# IgxGrid navigateTo メソッドを利用して、スクロール位置を動的に変更する

IgxGrid の `navigateTo` メソッドで、ボタン操作によりグリッドのスクロール位置を先頭行や最終行へ移動するサンプルです。
`navigateTo` には、表示したい行のインデックスを渡します。
最終行へ移動するときは、グリッドの `dataLength` から最終行のインデックスを求めています。

詳しい解説は、KB 記事「[IgxGrid navigateTo メソッドを利用して、スクロール位置を動的に変更する](https://kb.jp.infragistics.com/?p=1079)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `viewChild()` で取得した IgxGrid に対して、`goTop()` が `navigateTo(0)`、`goBottom()` が `navigateTo(dataLength - 1)` を呼びます。
- [src/app/home/home.html](src/app/home/home.html): 20 列 70 行のグリッドと、「先頭行へ移動」「最終行へ移動」の 2 つのボタンを配置しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
