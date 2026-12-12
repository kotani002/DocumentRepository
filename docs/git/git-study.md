# 2.Git入門

## 目次

1. 用語集
2. commit とは
3. branch とは
4. push とは
5. merge とは
6. fetch と pull とは
7. 逆 merge とは(相手の branch を取り込む)
8. conflict とは
9. branch 汚染とは
10. 安全に試すコツ
11. 過去の commit に巻き戻す方法
12. GUIツール(GitHub Desktop・Sourcetree・TortoiseGit)の用語集
13. 練習問題(reset と revert を GUI で試す)

このページでは、コマンドの打ち方ではなく、**画面に出てくる名前の意味**が分かることを目指します。ボタンやメッセージに出てくる名前を見て、「何をするものか」が分かるようになりましょう。

Git の基本がまだの人は、先に [1.Gitの概念](../naze-nani-git/index.html) を読んでください。

:::note info
「▶ もっと知りたい人へ」は、クリックすると開きます。最初は読まなくても大丈夫です。
:::

---

## 1. 用語集

:::note point
まずは、下の8個を覚えれば大丈夫です。ほかの言葉は、出てきたときに確認します。
:::

| 言葉 | 読み方 | ひとことで |
|---|---|---|
| commit | コミット | 今の状態を記録する(セーブする)こと。また、その1回分の記録 |
| stage | ステージ | 次の commit に入れる変更を、いったん置いておく場所(かご) |
| branch | ブランチ | 記録の流れを分けて、別々に作業する仕組み |
| push | プッシュ | 自分の PC の commit を、GitHub に送ること |
| pull | プル | GitHub の更新を、自分の PC に取り込むこと |
| merge | マージ | 別の branch の変更を、今の branch に取り込んで合流させること |
| conflict | コンフリクト | 同じ場所を別々に変えたため、Git が自動で合流できない状態 |
| Pull Request(PR) | プルリクエスト | 「この変更を取り込んでください」と頼んで、確認してもらう仕組み |

図の中では、自分の PC を **Local(ローカル)**、GitHub などネット上を **Remote(リモート)** と書いています。

:::more もっと知りたい人へ:出てきたら確認する言葉

| 言葉 | 意味 |
|---|---|
| repository(リポジトリ) | ファイルと、その記録をまとめて保存する置き場所 |
| clone(クローン) | GitHub の repository を、記録ごと自分の PC にコピーすること(最初の1回だけ) |
| origin(オリジン) | clone した元の場所につく名前。ふつうは GitHub の repository |
| add(アド) | 変更を stage に載せること(commit に入れるものとして選ぶ) |
| fetch(フェッチ) | GitHub の更新を見に行くだけで、作業中の branch には取り込まないこと |
| hash(ハッシュ) | commit ごとに自動で付く英数字の ID(背番号のようなもの) |
| HEAD(ヘッド) | 今自分がいる branch(や commit)を示す目印 |
| 逆 merge | 最新の main を、自分が作業中の branch に取り込むこと(この資料での呼び方) |
| reset(リセット) | 記録を過去の commit まで巻き戻すこと |
| revert(リバート) | 過去の commit を打ち消す、新しい commit を作ること |
| staged / unstaged | staged は stage に載っている状態、unstaged は変更はあるがまだ載っていない状態 |
| untracked / tracked | untracked は Git がまだ一度も記録していない新しいファイル、tracked は記録の対象になっているファイル |
| switch / checkout | branch を切り替えること(checkout は古い呼び方) |
| stash(スタッシュ) | commit していない変更を、一時的によけておくこと。あとで元に戻せる |
| review(レビュー) | ほかの人に、変更内容を確認してもらうこと |
| snapshot(スナップショット) | その時点の、フォルダ全体の状態(写真に撮ったようなもの) |
| diff(ディフ・差分) | 2つの時点を比べて、変わったところを表示したもの |
| .git | 記録が保存されているフォルダ(ふだんは隠れている)。消すと記録もすべて消える |
:::

---

## 2. commit とは

:::note point
commit は「今の状態をセーブする」こと。変更は **作業中のフォルダ → stage → 自分の PC の記録 → GitHub** の順に進みます。
:::

commit を重ねると、変更の記録が順番に並んだ「履歴」になります。ゲームのセーブのように、あとからその時点の状態に戻せます。

### Animationで分かる commit の流れ

「次へ ▶」を押すと、1コマずつ進みます。

:::anim commit-flow
![Gitの流れ](images/git_flow.svg)
:::

| 場所 | 図での名前 | 何をする場所か |
|---|---|---|
| 作業中のフォルダ | Working Directory | 実際にファイルを編集する場所 |
| stage | Staging Area | 次の commit に入れる変更を、いったん置いておく場所 |
| 自分の PC の記録 | Local Repository | 手元の PC にある、commit の履歴 |
| GitHub | Remote Repository | ネット上にある履歴 |

commit するときは、**message(何をしたかの説明文)** を書きます。あとから履歴を見たときに、何をしたかが分かるように書きます。

| 分かりにくい例 | 分かりやすい例 |
|---|---|
| 修正 | スコアが2回加算される不具合を修正 |
| 更新 | タイトル画面にスタートボタンを追加 |
| あああ | プレイヤーの移動速度を 5 から 3 に変更 |

:::more もっと知りたい人へ:画面に出てくる名前

| 名前 | 意味 |
|---|---|
| status | 今の状態(どのファイルが変わったか、stage に載っているか)の確認 |
| add(Stage) | 変更を stage に載せる(commit に入れるものとして選ぶ) |
| commit | stage にある変更を、自分の PC の記録にセーブする |
| message | その commit で何をしたかを書く説明文 |
| push | 自分の PC の commit を GitHub に送る |
| log / History | commit の履歴の一覧 |

各 commit には、見分けるための **hash** が自動で付きます(例: `a1b2c3d`)。「背番号」のようなもので、巻き戻したいときに「この commit に戻す」と指定するのに使います。History の画面で確認できます。
:::

---

## 3. branch とは

:::note point
branch は「記録の流れを分ける」仕組みです。main を安定版のまま残して、作業は別の branch で行います。
:::

ゲームでいえば、本編のセーブとは別のセーブ枠を作って、そこで寄り道をするようなものです。完成したら、main に merge(合流)します。

![branchとmerge](images/git_branch.svg)

| 名前 | 意味 |
|---|---|
| branch | 枝分かれした作業の流れ。「branch を切る」は、新しい branch を作ること |
| main | 基本となる、安定版の branch。古い repository では **master** という名前のこともある |
| feature | 新しい機能を作るための、作業用の branch(例: `feature/timer`) |
| HEAD | 今自分がいる branch を示す目印 |
| switch / checkout | branch を切り替える(移動する) |
| merge | 別の branch の変更を、今いる branch に取り込む |
| delete branch | 使い終わった branch を削除する。merge 済みなら、消しても変更は main に残る |

:::more もっと知りたい人へ:branch の仕組みと checkout

branch は、commit に付けた名前(しおりのようなもの)です。ファイルを丸ごとコピーするわけではないので、作成は一瞬で軽く済みます。

**checkout** は、branch の移動に使われていた古い呼び方です。今の Git では、branch の移動は **switch**、ファイルの復元は **restore** と、役割が分かれた名前になっています。Sourcetree や TortoiseGit では、今も Checkout という名前が使われています。どちらが出てきても「branch を切り替える」と読みかえてください。
:::

---

## 4. push とは

:::note point
push は「自分の PC の commit を GitHub に送る」こと。送られるのは **commit 済みの内容だけ**です。
:::

commit していない変更は送られません。送る単位は branch です。

### Animationで分かる push

:::anim push
![pushの流れ](images/git_push.svg)
:::

| 名前 | 意味 |
|---|---|
| origin | 送り先(GitHub の repository)につく、標準の名前 |
| Push origin | origin に push する(GitHub Desktop の表示) |
| Publish branch | 作った branch を、初めて GitHub に送る(GitHub Desktop の表示) |
| up to date with 'origin/...' | 手元と GitHub が同じ状態 |

:::note warn
「**rejected**(拒否)」と出たら、ほかの人が先に push していて、GitHub のほうが先に進んでいます。先に **pull** で取り込んでから、もう一度 push します。**force push**(強制的に上書きする push)はしないでください。
:::

:::more もっと知りたい人へ:upstream(追跡先)

**upstream** は、「この branch はいつも、GitHub のこの branch に送る」という、覚えておいた送り先のことです。一度設定すると、2回目からは送り先を指定しなくても push できます。
:::

---

## 5. merge とは

:::note point
merge は「別の branch を、今いる branch に取り込む」こと。**取り込まれる側(main)に移動してから**行います。
:::

ふつうは、feature での作業が終わったら、main に取り込むために使います。

### Animationで分かる merge

:::anim merge
![mergeの流れ](images/git_merge.svg)
:::

手順は2つです。

1. merge 先の branch(`main`)に切り替える
2. `feature` を、今の branch(`main`)に merge する

| すること | Git の用語 | GitHub Desktop | Sourcetree | TortoiseGit |
|---|---|---|---|---|
| merge 先に切り替える | switch(checkout) | Current Branch で main を選ぶ | Checkout | Switch/Checkout |
| branch を取り込む | merge | Branch → Merge into Current Branch → feature を選ぶ | feature を右クリック → Merge | Merge → feature を選ぶ |

merge のしかたは、main 側に新しい commit があるかどうかで変わります。

| | main に新しい commit がない | main にも新しい commit がある |
|---|---|---|
| merge のしかた | **fast-forward**(main の名札を進めるだけ) | **merge commit** を作って、2本の流れを合流させる |
| History の見た目 | 一直線のまま | 線が分かれて、また1本に戻る |
| commit の数 | 増えない | merge commit が1つ増える |

:::note warn
merge で変わるのは、今いる branch(merge 先)だけです。取り込んだ側の feature は変わりません。同じ場所を別々に変えていると conflict が起きます(「8. conflict とは」)。
:::

:::more もっと知りたい人へ:画面に出てくる名前

| 名前 | 意味 |
|---|---|
| Merge into Current Branch | 選んだ branch を、今いる branch に取り込む |
| merge commit | 2つの branch の変更をまとめた、合流のための commit |
| fast-forward | merge commit を作らずに、main を feature の位置まで進めるだけで済んだ |
:::

---

## 6. fetch と pull とは

:::note point
fetch は「GitHub の更新を**見に行くだけ**」、pull は「見に行って、**作業中の branch に取り込む**」です。pull = fetch + merge。
:::

ほかの人が GitHub に push すると、GitHub のほうが手元より先に進みます。その更新を持ってくる方法が fetch と pull です。

### Animationで分かる fetch と pull

:::anim fetch-pull
![fetchとpullの違い](images/git_fetch_pull.svg)
:::

よく似た3つの名前があります。

| 名前 | 何か | どこにあるか | いつ変わるか |
|---|---|---|---|
| `origin` | GitHub の repository につけた名前 | -(名前だけ) | - |
| `main` | 自分が作業する main | 自分の PC | 自分が commit・merge・pull したとき |
| `origin/main` | GitHub の main を、最後に確認したときの控え | 自分の PC | fetch・pull・push したとき |

`origin/main` は「GitHub の main はこうだった」というメモのようなものです。自分で編集するのは `main` だけです。

| すること | Git の用語 | GitHub Desktop | Sourcetree | TortoiseGit |
|---|---|---|---|---|
| 更新を見に行くだけ | fetch | Fetch origin | Fetch | Git Fetch |
| 見に行って取り込む | pull | Pull origin | Pull | Git Pull |

| 表示 | 意味 |
|---|---|
| behind 'origin/main' by 2 commits | GitHub のほうが2つ先に進んでいる。pull すると追いつく |
| ahead of 'origin/main' by 1 commit | 手元のほうが1つ先に進んでいる。まだ push していない commit がある |

:::note info
迷ったら、まず fetch で確かめてから取り込むのが安全です。pull では、取り込み中に conflict が起きることがあります(「8. conflict とは」)。
:::

:::more もっと知りたい人へ:fetch のあとの確認と、pull の merge commit

fetch のあとは、次のところで確認できます。

- GitHub Desktop:ボタンが **Pull origin** に変わり、取り込んでいない commit の数が出ます
- Sourcetree・Fork:History(グラフ)に `origin/main` が、自分の `main` より先に出ます。その commit をクリックすると、変更内容が見られます

pull しても、手元に push していない commit がなければ fast-forward になるので、merge commit は増えません。手元と GitHub の両方に新しい commit があるときだけ、merge commit が作られます。
:::

---

## 7. 逆 merge とは(相手の branch を取り込む)

:::note point
逆 merge は、**最新の main を、自分の branch に取り込む**こと。conflict を、自分の branch の上で早めに直せます。
:::

正式な Git 用語ではなく、この資料での呼び方です。

### Animationで分かる逆 merge

:::anim reverse-merge
![逆mergeの流れ](images/git_reverse_merge.svg)
:::

| | ふつうの merge | 逆 merge |
|---|---|---|
| 向き | 自分の branch → main | main → 自分の branch |
| 目的 | 完成した作業を main に渡す | main の最新を、自分の branch に受け取る |
| 実行する場所 | main の上 | 自分の branch の上 |

作業している間に、ほかの人が main を更新していることがあります。そのまま Pull Request を出すと、最後に conflict が見つかって困ります。先に逆 merge しておけば安心です。

1. `main` に切り替えて、pull で最新にする
2. 自分の branch(`feature`)に戻る
3. `main` を、今の branch(`feature`)に merge する

| すること | Git の用語 | GitHub Desktop | Sourcetree | TortoiseGit |
|---|---|---|---|---|
| 自分の branch に切り替える | switch(checkout) | Current Branch で選ぶ | Checkout | Switch/Checkout |
| main を取り込む | merge | Branch → Merge into Current Branch → main を選ぶ | main を右クリック → Merge | Merge → main を選ぶ |

:::note warn
merge する前に、**自分の branch に切り替わっていること**を必ず確認します。main にいるまま実行すると、向きが逆になります。同じ場所を変えていると、逆 merge でも conflict が起きます(「8. conflict とは」)。
:::

:::more もっと知りたい人へ:origin/main を直接取り込む・rebase

fetch したあとなら、`main` に切り替えずに、`origin/main` を自分の branch に直接 merge することもできます(GitHub Desktop の Merge into Current Branch では、一覧に `origin/main` も出てきます)。ただし、手元の `main` は古いまま残るので、慣れるまでは上の手順のほうが分かりやすいです。

| 名前 | 意味 |
|---|---|
| update from main / Merge main into ... | main の最新を、自分の branch に取り込む(この資料でいう逆 merge) |
| rebase | main の最新を取り込む、merge とは別の方法。History が一直線になるが、commit を作り直すため、push 済みの branch では force push が必要になる。**今は覚えなくて大丈夫です** |
:::

---

## 8. conflict とは

:::note point
conflict は、エラーではなく「**ここは人が決めてください**」という Git からの確認です。
:::

同じファイルの同じ場所を別々に変えると、Git は「どちらを残すか」を自動では決められません。2人が同じ文章の同じ行を、別々に書き換えたときのようなものです。

![conflictが起きる場面](images/git_conflict.svg)

| | 場面 |
|---|---|
| 起きるとき | 同じファイルの同じ場所を変えていて、merge や pull で取り込んだとき |
| 起きないとき | 別のファイルや、同じファイルの別の場所を変えていたとき(Git が自動で合流する) |

| 表示 | 意味 |
|---|---|
| CONFLICT | 自動で merge できない場所があった |
| both modified / conflicted files | そのファイルが両方の branch で変更されていて、conflict している |

### conflict の直し方

conflict が起きると、Git はファイルに目印の行を書き込みます。

```
<<<<<<< HEAD
title: Git入門
=======
title: 学習メモ
>>>>>>> feature
```

| 目印の行 | 意味 |
|---|---|
| `<<<<<<< HEAD` 〜 `=======` | 今いる branch(この例では `main`)の内容 |
| `=======` 〜 `>>>>>>> feature` | 取り込もうとしている branch(`feature`)の内容 |

![conflictの解消の流れ](images/git_conflict_fix.svg)

1. conflict が出たファイルを開く
2. 残す内容を決める(`main` の内容、`feature` の内容、または両方を合わせた内容)
3. 目印の行(`<<<<<<<`、`=======`、`>>>>>>>` の3種類)を消す
4. 保存して、stage に載せる(直したと伝える)
5. commit して、merge を完了する

| 手順 | GitHub Desktop | Sourcetree | TortoiseGit |
|---|---|---|---|
| ① conflict のファイルを探す | Changes タブの conflicted files | ファイルを右クリック → Resolve Conflicts | conflict のファイルを右クリック → TortoiseGit のメニュー |
| ② 開いて直す | Open in エディタ名 | Launch External Merge Tool | Edit Conflicts |
| ③ 直したと伝える | 自動で stage される | Mark Resolved | TortoiseGit → Resolved |
| ④ commit する | Commit merge | Commit | Git Commit |

:::note info
`HEAD` 側は、いつも「今いる branch」です。ふつうの merge(main にいて feature を取り込む)なら HEAD は `main`、逆 merge(feature にいて main を取り込む)なら HEAD は `feature` です。
:::

:::more もっと知りたい人へ:途中でやめる・片方を丸ごと選ぶ

| 名前 | 意味 |
|---|---|
| Resolve / Resolved / Mark Resolved | conflict を直した(直したと Git に伝える) |
| Mine(ours) | 今いる branch 側の内容 |
| Theirs | 取り込もうとしている相手の branch 側の内容 |
| Abort merge | merge を取り消して、merge する前の状態に戻す。途中でやめたいときに使う |

:::note warn
Sourcetree の `Resolve Using 'Mine'` / `Resolve Using 'Theirs'` は、ファイル全体をどちらか片方に置き換えます。conflict していない部分の変更も消えるので、画像などのファイルや、片方を丸ごと捨てるときだけ使ってください。
:::

conflict を減らすには、作業を始める前に pull で最新にして、同じファイルを同時に別々の人が編集しないようにします。
:::

---

## 9. branch 汚染とは

:::note point
branch 汚染は、入れたくないものが branch に混ざった状態です。**Pull Request で、merge する前に中身を確認**すれば防げます。
:::

よくある例は次のとおりです。

- `main` に直接、作りかけの変更を commit してしまった
- `.vs/` や `Library/` など、ツールが自動で作る不要なファイルを commit した
- パスワードや API キーなどの秘密情報を commit した
- 別の作業の commit が混ざったまま merge した

| 防ぎ方 | すること |
|---|---|
| branch を切る | 作業は必ず、main ではない branch で行う |
| .gitignore | commit しないファイルを、最初に設定しておく |
| commit 前の確認 | status と diff で、入れるものを確認する |
| **Pull Request(おすすめ)** | main へ直接 push せず、作業 branch を push して PR を作り、差分を確認してから merge する |

![Pull Requestの流れ](images/git_pr.svg)

| 名前 | 意味 |
|---|---|
| .gitignore | 「このファイルは commit しない」と指定する設定ファイル |
| diff(差分) | 変更前と変更後で、どこが変わったかを表示したもの |
| Pull Request | GitHub で「この branch を main に merge してください」と頼む仕組み |
| branch protection(branch 保護) | main などへの直接 push を禁止して、PR を必ず通すようにする GitHub の設定 |

:::more もっと知りたい人へ:Pull Request の名前と branch 保護

Pull Request は、「私の branch を pull(取り込み)してください」とお願いする、という意味の名前です。操作の pull とは別のもので、実際に行われるのは merge です。GitLab では、同じ仕組みを **Merge Request** と呼びます。

branch 保護を設定すると、うっかり `main` に push してしまう事故を、仕組みで防げます。無料プランでは public の repository でだけ使えます(private の repository で使うには、有料プランが必要です)。
:::

:::more もっと知りたい人へ:.gitignore の書き方と untrack

`.gitignore` は、repository のいちばん上のフォルダ(`.git` と同じ場所)に置きます。1行に1つ、commit しないフォルダやファイルを書きます。

```
# Unity が自動で作るフォルダ
Library/
Temp/
Logs/
# Visual Studio の設定
.vs/
# 秘密情報
.env
```

GitHub で repository を作るときに、**Add .gitignore** で「Unity」などのテンプレートを選ぶと、最初から用意されます。

`.gitignore` に書いたファイルは、まだ Git の記録に入っていない場合だけ無視されます。すでに commit してしまったファイルは、**untrack**(ファイルは残したまま、記録の対象から外す)してから commit し直します。

| ツール | untrack のしかた |
|---|---|
| Sourcetree | ファイルを右クリック → Stop Tracking |
| TortoiseGit | ファイルを右クリック → TortoiseGit → Delete (keep local) |
| コマンド | `git rm --cached ファイル名`(フォルダは `git rm -r --cached フォルダ名`) |

GitHub Desktop には untrack のメニューがないので、コマンドを使います。untrack したあと、commit して push すると、GitHub からも外れます(手元のファイルは残ります)。
:::

---

## 10. 安全に試すコツ

:::note point
巻き戻しの前に、**バックアップ用の branch** を作っておきます。失敗しても、その branch の状態に戻せます。
:::

たとえば `backup-before-reset` という名前で branch を作ってから、巻き戻しを試します。うまくいかなかったら、その branch の状態まで reset すれば元どおりです。

バックアップ用の branch は、巻き戻しがうまくいったことを確かめてから削除します。

---

## 11. 過去の commit に巻き戻す方法

:::note point
**まだ push していなければ reset、push 済みなら revert** が目安です。
:::

まず、やりたいことから使う名前を選びます。

| やりたいこと | 使う名前 | くわしくは |
|---|---|---|
| commit 前の変更を捨てたい | Discard / restore | A |
| まだ push していない commit をやり直したい | reset | B |
| push 済みの変更を取り消したい | revert | C |
| 消してしまった履歴を探したい | reflog | D |

### Animationで分かる reset と revert

:::anim reset-revert
![resetとrevertの違い](images/git_reset_revert.svg)
:::

### A. まだ commit していない変更を捨てる

| 名前 | 意味 |
|---|---|
| Discard(Discard Changes)/ restore | commit していない変更を捨てて、最後の commit の状態に戻す |
| unstage | stage から外す(add を取り消す)。ファイルの変更は残る |
| clean | Git の記録に入っていない(untracked の)新しいファイルを削除する |

:::note warn
Discard や clean で消えた変更は戻せません。実行する前に、消える対象を確認してください。
:::

### B. commit 済みだが、まだ push していない

reset で、今の branch を過去の commit まで戻します。reset には3つの種類があり、戻したあとに変更が残るかどうかが違います。

| 種類 | 取り消した commit の変更 | 使う場面 |
|---|---|---|
| Soft | stage に載ったまま残る(すぐ commit し直せる) | message を書き直したい、commit をまとめたい |
| Mixed(標準) | 作業中のフォルダに残る(stage には載っていない) | 入れるファイルを選び直したい |
| Hard | 消える | 変更ごと、なかったことにしたい |

:::note warn
Hard は、作業中のフォルダの変更も消します。迷ったときは、先に Soft か Mixed を使うか、バックアップ用の branch を作ってから実行してください。
:::

:::more もっと知りたい人へ:HEAD~1

**HEAD~1**(または **HEAD^**)は、「今の commit の1つ前」という意味です。**HEAD~2** なら2つ前です。GUI ツールでは、戻したい commit を History でクリックして選ぶので、自分で打つことはありません。ネットの解説やエラーメッセージで見かけたときに、意味が分かれば十分です。
:::

### C. すでに push 済み(共同作業中)

履歴を書き換えずに、打ち消す commit を新しく作る **revert** を使います。元の commit は履歴に残ります。打ち消す commit を作ったら、push します。

:::more もっと知りたい人へ:force push

| 名前 | 意味 |
|---|---|
| force push | GitHub の履歴を、手元の履歴で強制的に上書きする |
| force with lease | 「知らない変更が GitHub に増えていたら、上書きしない」という安全装置つきの force push |

push 済みの commit を reset で消し、force push で GitHub にも反映する方法もありますが、ほかの人の履歴と食い違って混乱を招くので、共有の branch では使いません。

たとえば、自分だけが使っている `feature` branch を push したあとで、秘密情報を commit していたことに気づいたときは、やむを得ず force with lease を使います。
:::

### D. 間違えて Hard Reset してしまった

| 名前 | 意味 |
|---|---|
| reflog | HEAD が動いた記録(操作の履歴)。消えたように見える commit も、多くの場合ここから見つけて戻せる |
| HEAD@{2} | reflog の中で「2回前に HEAD があった場所」 |

:::note warn
reflog の記録は一定期間(標準では約90日)で消えます。戻すなら早めに行ってください。
:::

---

## 12. GUIツールの用語集

:::note point
ボタンの名前はツールごとに違っても、中でしていることは同じです。左の「Git の用語」が分かれば、どのツールでも迷いません。
:::

| すること | Git の用語 | GitHub Desktop | Sourcetree | TortoiseGit |
|---|---|---|---|---|
| commit に入れるものを選ぶ | add | 変更ファイルのチェック | Stage | Add |
| 変更を記録する | commit | Commit | Commit | Git Commit |
| GitHub へ送る | push | Push origin | Push | Git Push |
| 更新を見に行くだけ | fetch | Fetch origin | Fetch | Git Fetch |
| 見に行って取り込む | pull | Pull origin | Pull | Git Pull |
| branch を作る | branch | New Branch | Branch | Create Branch |
| branch を切り替える | switch(checkout) | Current Branch で選ぶ | Checkout | Switch/Checkout |
| branch を合流させる | merge | Merge into Current Branch | Merge | Merge |
| commit 前の変更を捨てる | restore(discard) | Discard Changes | Discard | **Revert** ⚠ |
| 過去に戻す | reset | Reset to commit | Reset current branch to this commit | Reset to this |
| 打ち消しの commit を作る | revert | Revert Changes in Commit | Reverse commit | **Revert change by this commit** ⚠ |

:::note warn
⚠ の2つは、名前が似ていますが別の操作です。TortoiseGit の **Revert** は「commit 前の変更を捨てる」という意味で、Git の revert(打ち消しの commit を作る)とは違います。TortoiseGit で打ち消しの commit を作るのは **Revert change by this commit** です。
:::

Fork を使っている場合も、ボタンの名前は Sourcetree とほぼ同じです(Fetch、Pull、Push、Stash、Commit など)。見つからないときは、commit やファイルを右クリックしたメニューを確認してください。メニュー名は、バージョンや表示言語で変わることがあります。

:::more もっと知りたい人へ:GitHub Desktop で reset する

**History** タブで戻したい commit を右クリックし、**Reset to commit** を選びます。

- 戻したあとの変更は、作業中のフォルダに、commit していない状態で残ります(Mixed に近い動き)
- 変更もいらない場合は、そのあと **Discard Changes** で捨てます(Hard と同じ結果)
- 戻せるのは、まだ push していない commit の範囲だけです。たとえば、A・B を push 済みで、C・D をまだ push していないとき、B・C には戻せますが、A には戻せません
- push 済みの commit を取り消したいときは、reset ではなく **Revert Changes in Commit** を使います

参考: [Resetting to a commit in GitHub Desktop](https://docs.github.com/en/desktop/managing-commits/resetting-to-a-commit-in-github-desktop)
:::

---

## 13. 練習問題(reset と revert を GUI で試す)

:::note point
練習用の repository で、reset と revert を実際に試してみます。GitHub Desktop・Sourcetree・TortoiseGit のどれでも、同じ流れでできます。
:::

:::note warn
練習用の新しい repository で試してください。本物のプロジェクトでは行わないでください。
:::

### 準備:練習用の履歴を作る

![準備:3回 commit して履歴を作る](images/git_practice_setup.svg)

1. 練習用の新しい repository を作る
2. その中に `a.txt` を作って commit する(message は `A`)
3. `b.txt` を作って commit する(message は `B`)
4. `c.txt` を作って commit する(message は `C(間違い)`)
5. History に、A・B・C の3つが並んでいれば準備完了です

| 操作 | GitHub Desktop | Sourcetree | TortoiseGit |
|---|---|---|---|
| repository を作る | File → New repository | File → New → Create Local Repository | 空のフォルダを右クリック → Git Create repository here |
| commit する | 変更ファイルにチェック → message を入力 → Commit to main | ファイルを Stage → message を入力 → Commit | フォルダを右クリック → Git Commit → message を入力 → Commit |
| History を見る | History タブ | メイン画面の履歴(ログ) | フォルダを右クリック → Show Log |

### 問題1:reset で B まで戻す

C(間違い)の commit を、なかったことにします。目標は、a.txt と b.txt だけが残る状態(Hard Reset)です。

![問題1:reset で B まで戻す](images/git_practice_reset.svg)

| 手順 | GitHub Desktop | Sourcetree | TortoiseGit |
|---|---|---|---|
| ① 履歴を開く | History タブ | メイン画面の履歴 | Show Log |
| ② B を右クリック | History の commit B を右クリック | 履歴の commit B を右クリック | ログの commit B を右クリック |
| ③ reset を選ぶ | Reset to commit | Reset current branch to this commit → Hard を選ぶ | Reset to this → Hard を選ぶ |
| ④ 変更を捨てる | Changes タブで Discard All Changes | いらない(Hard で消える) | いらない(Hard で消える) |

**確認すること**:History から C が消え、フォルダから c.txt もなくなっています。

:::note info
GitHub Desktop の Reset to commit は、戻したあとの変更を作業中のフォルダに残す動きです。そのため、c.txt を消すには④で変更を捨てます。
:::

### 問題2:revert で C を打ち消す

履歴を消さずに、C の内容を打ち消す commit(C')を作ります。目標は、History に A・B・C・C' が残り、c.txt だけがフォルダから消える状態です。

問題1のあとは C が消えているので、新しい repository で準備をやり直してから始めます。

![問題2:revert で C を打ち消す](images/git_practice_revert.svg)

| 手順 | GitHub Desktop | Sourcetree | TortoiseGit |
|---|---|---|---|
| ① 履歴を開く | History タブ | メイン画面の履歴 | Show Log |
| ② C を右クリック | History の commit C を右クリック | 履歴の commit C を右クリック | ログの commit C を右クリック |
| ③ revert を選ぶ | Revert Changes in Commit | Reverse commit | Revert change by this commit |
| ④ 結果を確認 | History に C' が増えている | History に C' が増えている | History に C' が増えている |

**確認すること**:History に C' が増え、C は残ったままです。フォルダから c.txt はなくなっています。

:::note info
ツールによっては、revert の途中で commit の確認画面が開きます。その場合は、そのまま commit まで進めてください。
:::

### 2つの違い

| | reset | revert |
|---|---|---|
| 履歴 | C が消える | C は残り、C' が増える |
| 向いている場面 | まだ push していないとき | push 済みのとき |
