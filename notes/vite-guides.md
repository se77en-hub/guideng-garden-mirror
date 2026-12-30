# Vite で 3D 体験に五言語の「玄関」をつくる

「おみくじを引いてみて」と友人にリンクを送るとき、どこに着いてほしいでしょうか。境内の入り口から歩くのも楽しいのですが、初めての人には、おみくじ所に直接行ける道も用意したくなります。

ブラウザで歩ける架空の神社「ここに、あかり」には、同じ場所を訪ねるための二つの入口があります。

- [日本語の参拝ガイド](https://kokoniakari.com/ja/?utm_source=github)を開くと、まず写真と案内が読めます。行き先を選ぶまでは 3D の読み込みが始まりません。
- [夕暮れの石段](https://kokoniakari.com/?lang=ja&stop=steps&time=dusk&utm_source=github)を開くと、直接 3D の境内に入ります。

![夕暮れの石段から見た「ここに、あかり」の拝殿](../media/shrine.jpg)

この違いを作るために、Vite のビルド時に五つの小さな HTML を用意しました。案内を読むだけなら、ブラウザが WebGL を使えるかどうかを気にする必要はありません。

## リンクを開いた人が、選んだ言語で歩けるようにする

ドメインのルートでは、訪問者が保存している言語設定やブラウザの設定を使えます。一方、友人から受け取った日本語の案内が、端末の設定だけで別の言語に切り替わると、同じボタンを探すのが難しくなります。

そこで、ガイドの言語はパスで決めました。ガイドから 3D へ移るときには、その言語を URL の `lang` で渡します。

| ガイド | HTML の言語タグ | 3D に渡す値 |
| --- | --- | --- |
| [日本語](https://kokoniakari.com/ja/?utm_source=github) | `ja` | `lang=ja` |
| [English](https://kokoniakari.com/en/?utm_source=github) | `en` | `lang=en` |
| [简体中文](https://kokoniakari.com/zh-hans/?utm_source=github) | `zh-Hans` | `lang=zh-Hans` |
| [繁體中文](https://kokoniakari.com/zh-hant/?utm_source=github) | `zh-Hant` | `lang=zh-Hant` |
| [한국어](https://kokoniakari.com/ko/?utm_source=github) | `ko` | `lang=ko` |

たとえば [日本語のおみくじ所](https://kokoniakari.com/?lang=ja&stop=omikuji&utm_source=github) では、`lang=ja` が今回の表示言語、`stop=omikuji` が目的地です。リンクを開いただけで、以前保存した言語設定を上書きすることはありません。園内のメニューで言語を選び直したときは、URL の一時指定を外してから再読み込みします。これを忘れると、何度言語を変えても最初の言語に戻ってしまいます。

## 検索用の URL と、目的地への道順を整理する

日本語のガイドを例にすると、正規 URL は `https://kokoniakari.com/ja/` です。どこから来たかを示す `utm_source` や、歩き始める時刻は含めません。各言語のガイドは、それぞれ自分自身を `canonical` に指定します。

`hreflang` には、自分を含む五言語の対応ページを列挙します。日本語から英語を指したら、英語からも日本語を指す、という関係です。「ここに、あかり」では自動で言語を選べるルートを `x-default` とし、ルートからも五言語のガイドを案内しています。

この一覧と、画面上で人が押す言語リンクの両方を、一つの言語表から組み立てるのがコツです。翻訳を一つ追加した日に、ほかの四言語からのリンクが抜ける事故を減らせます。

## 別の題材で試す。星空観察室を五言語にする

ここからは、架空の星空ビューアを題材にした独立した例です。すでに Vite で動くアプリが `/` にあり、サイトをドメイン直下で公開する前提です。五つの案内ページをビルド時に追加し、各ページに言語切り替えとビューアへのリンクを置きます。この例では既定の案内に英語を選びます。

次の内容を小さな Vite プロジェクトの `vite.config.mjs` に置きます。既存の設定がある場合は `skyGuides()` をそのプロジェクトの `plugins` 配列に加えます。公開時は `https://example.org` を自分の公開先に替えてください。

```js
const origin = 'https://example.org'
const copy = [
  ['ja', '日本語', '星空観察室', '星座を選んで、夜空を見上げましょう。', '星空を見る'],
  ['en', 'English', 'Night sky viewer', 'Pick a constellation and look up.', 'View the sky'],
  ['zh-Hans', '简体中文', '星空观察室', '选一个星座，抬头看夜空。', '看星空'],
  ['zh-Hant', '繁體中文', '星空觀察室', '選一個星座，抬頭看看夜空。', '看星空'],
  ['ko', '한국어', '밤하늘 관찰실', '별자리를 고르고 밤하늘을 올려다보세요.', '밤하늘 보기'],
]

const path = lang => '/sky/' + lang.toLowerCase() + '/'
const absolute = lang => new URL(path(lang), origin).href
const esc = value => value.replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;').replaceAll('"', '&quot;')

function skyGuides() {
  return {
    name: 'sky-guides',
    apply: 'build',
    generateBundle() {
      const alternates = copy.map(([lang]) =>
        `<link rel="alternate" hreflang="${lang}" href="${absolute(lang)}">`
      ).join('\n')

      for (const [lang, , title, intro, button] of copy) {
        const nav = copy.map(([tag, label]) => {
          const current = lang === tag ? ' aria-current="page"' : ''
          return `<a href="${path(tag)}" lang="${tag}"${current}>${esc(label)}</a>`
        }).join(' · ')

        const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(intro)}">
<link rel="canonical" href="${absolute(lang)}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${absolute('en')}">
</head>
<body>
<nav>${nav}</nav>
<main>
  <h1>${esc(title)}</h1>
  <p>${esc(intro)}</p>
  <a href="/?lang=${encodeURIComponent(lang)}">${esc(button)}</a>
</main>
</body>
</html>`

        this.emitFile({
          type: 'asset',
          fileName: path(lang).slice(1) + 'index.html',
          source: html,
        })
      }
    },
  }
}

export default { plugins: [skyGuides()] }
```

`this.emitFile()` に渡す名前は出力ディレクトリからの相対パスです。例えば `/sky/ja/` なら、先頭のスラッシュを取り、末尾に `index.html` を付けます。既定の出力先では `dist/sky/ja/index.html` ができます。

この例が生成するのはガイドとリンクまでです。ビューア側でも、起動時に URL の言語が対応言語の一つであることを確かめてから使います。次の関数は保存済みの設定を変更しません。

```js
function languageForThisVisit(fallback) {
  const requested = new URLSearchParams(location.search).get('lang')
  const allowed = ['ja', 'en', 'zh-Hans', 'zh-Hant', 'ko']
  return allowed.includes(requested) ? requested : fallback
}
```

使用する言語が増える場合は、この一覧も共通のモジュールから読み込むと管理しやすくなります。

## 最初の HTML を確かめる

例のプラグインはビルド時にだけ動きます。開発サーバーでルートのアプリが表示されても、ガイドの生成が成功したとはまだ分かりません。まずプロジェクトのルートで次の二つを実行します。

```sh
npx vite build
npx vite preview --host 127.0.0.1 --port 4173 --strictPort
```

別のターミナルから、JavaScript が動く前の HTML を見ます。

```sh
curl -fsS 'http://127.0.0.1:4173/sky/ja/?utm_source=sample'
```

期待するのは、本文に「星空観察室」があり、正規 URL が `https://example.org/sky/ja/` のままであることです。ステータスが 200 でも、サーバーの設定次第で別のページの HTML が返ることがあります。

五言語すべてを一度に確かめるには、次の例を `check-guides.mjs` として保存し、プレビューを起動したまま `node check-guides.mjs` を実行します。ここでは先ほど生成した書式をそのまま検査します。

```js
import assert from 'node:assert/strict'

const local = 'http://127.0.0.1:4173'
const origin = 'https://example.org'
const languages = ['ja', 'en', 'zh-Hans', 'zh-Hant', 'ko']
const path = tag => '/sky/' + tag.toLowerCase() + '/'

for (const lang of languages) {
  const res = await fetch(local + path(lang) + '?utm_source=sample')
  assert.equal(res.status, 200)
  assert.match(res.headers.get('content-type') || '', /text\/html/)
  const html = await res.text()
  assert.ok(html.includes(`<html lang="${lang}">`))
  assert.equal(html.split('<h1>').length - 1, 1)
  assert.ok(html.includes(`rel="canonical" href="${origin + path(lang)}"`))
  assert.ok(html.includes(`href="/?lang=${lang}"`))
  assert.equal(html.split('hreflang=').length - 1, 6)
  for (const tag of [...languages, 'x-default']) {
    const url = origin + path(tag === 'x-default' ? 'en' : tag)
    assert.ok(html.includes(`hreflang="${tag}" href="${url}"`))
  }
  console.log(lang, 'OK')
}
```

最後に、ブラウザで JavaScript を無効にして日本語から英語へ移動してみます。見出しと本文を読めて、戻るボタンでも元の言語に戻れれば、ガイドだけで移動できています。次に JavaScript を有効に戻し、別の言語を保存した端末で、ガイドからビューアに入ったときの言語を確かめます。

本番でも、配信先が末尾のスラッシュをどう扱うか、存在しないパスで 404 が返るかを確認しておくと安心です。検索結果に載ったかどうかは、配信テストの後に別途確認する項目です。

「ここに、あかり」で同じ流れを試すなら、[英語のガイド](https://kokoniakari.com/en/?utm_source=github)から日本語に切り替え、「おみくじを引く」を選んでみてください。短い説明を読んでから、行きたい場所へ歩き出せます。

[もう一つの制作ノート「スマホの画面に何を描くか」](./three-mobile.md)　・　[日本語の参拝ガイド](https://kokoniakari.com/ja/?utm_source=github)
