# 1.Gitの概念

## 目次

1. まず覚える12の言葉
2. Git と GitHub の違い
3. commit と push の違い
4. stage の役割
5. branch の仕組み
6. 開発の始めから終わりまでの流れ
7. Git を使うためのアプリ(GitHub Desktop・Sourcetree・Fork)

Git を初めて使う人のためのページです。コマンドの打ち方ではなく、**言葉の意味**が分かることを目指します。

このページでは、Git を「**ゲームのセーブ**」にたとえて説明します。

:::note info
「▶ もっと知りたい人へ」は、クリックすると開きます。最初は読まなくても大丈夫です。
:::

---

## 1. まず覚える12の言葉

:::note point
最初は、この12個だけ覚えれば大丈夫です。
:::

画面に出てくる名前は英語なので、英語のまま覚えます。

| 言葉 | 読み方 | ひとことで(ゲームのセーブでたとえると) |
|---|---|---|
| Git | ギット | ファイルの変更を記録する道具(セーブ機能) |
| GitHub | ギットハブ | 記録をネットに預けて、みんなで共有する Web サイト(セーブデータの預け先) |
| repository | リポジトリ | ファイルと、その記録をまとめて入れておく箱(セーブデータの保管箱) |
| commit | コミット | 今の状態を記録する(セーブする) |
| stage / add | ステージ / アド | 記録するファイルを選ぶ(セーブに入れるものを選ぶ) |
| push | プッシュ | 自分の PC の記録を GitHub に送る(預け先にアップロード) |
| pull | プル | GitHub の最新の記録を自分の PC に持ってくる(預け先からダウンロード) |
| clone | クローン | GitHub の箱を、丸ごと自分の PC にコピーする(最初の1回だけ) |
| branch | ブランチ | 記録の流れを分けて、別々に作業する(セーブ枠を分ける) |
| main | メイン | 基本になる branch(本編のセーブ枠) |
| merge | マージ | 分けた branch を合流させる(別ルートの進み具合を本編に取り込む) |
| Pull Request | プルリクエスト | 「合流させてください」と頼んで、確認してもらう仕組み(略して PR) |

図の中には、次の2つの言葉も出てきます。

| 言葉 | 意味 |
|---|---|
| Local(ローカル) | 自分の PC の中 |
| Remote(リモート) | GitHub など、ネット上 |

ここにない言葉は、[2.Git入門](../git/index.html) の「用語集」にまとめています。

---

## 2. Git と GitHub の違い

:::note point
Git は「自分の PC で記録する道具」、GitHub は「その記録をネットに預ける場所」です。
:::

![GitとGitHubの違い](images/git_vs_github.svg)

名前は似ていますが、別のものです。

| | Git | GitHub |
|---|---|---|
| 何か | 記録する**道具**(アプリ) | 記録を預ける**場所**(Web サイト) |
| どこにある | 自分の PC の中 | ネット上 |
| ネットは必要? | いらない | いる |
| ゲームでたとえると | セーブ機能 | セーブデータの預け先 |

Git だけでも使えます。GitHub に預けると、ほかの人と共有したり、PC が壊れたときの備えになったりします。

:::more もっと知りたい人へ:GitHub は無料? 作ったものは公開される?

GitHub は、個人で使うなら**無料**です。有料プランは、会社やチームで細かい管理をしたいときのものです。

公開するかどうかは、repository ごとに選べます。

| | public(パブリック) | private(プライベート) |
|---|---|---|
| 見られる人 | ネット上の誰でも | 自分と、招待した人だけ |
| 書き換えられる人 | 自分と、許可した人だけ | 自分と、許可した人だけ |
| 向いているもの | 見てもらいたいもの(学習の成果など) | 仕事のもの、まだ見せたくないもの |
| 無料で使える? | 使える | 使える |

あとから、repository の設定(Settings)で切り替えられます。

:::note alert
public にすると、今のファイルだけでなく、**過去の記録もすべて**見られます。パスワードを一度でも commit すると、あとで消しても記録に残ります。public にする前に、秘密の情報が入っていないか確認してください。
:::

GitHub Pages(repository の中身を Web ページとして公開する機能)は、無料プランでは public の repository だけで使えます。

GitHub のような預け先は、ほかにもあります(GitLab、Bitbucket など)。Git の使い方は同じです。
:::

:::more もっと知りたい人へ:Git は何を記録しているの?

1回の commit で、次のものがまとめて記録されます。commit が順番につながったものを「**履歴**」と呼びます。

| 記録されるもの | 内容 |
|---|---|
| ファイルの中身 | その時点の、フォルダ全体の状態 |
| message(メッセージ) | 「ログイン画面を追加」など、何をしたかの説明 |
| 誰が・いつ | commit した人と日時 |
| 1つ前の commit | どの commit の続きか(これで履歴がつながる) |
| hash(ハッシュ) | commit を見分けるための ID(英数字) |

毎回フォルダ全体を記録しても、容量はあまり増えません。変更していないファイルは、もう一度コピーせず、「前と同じ」という印だけを記録するからです。

| 言葉 | 意味 |
|---|---|
| snapshot(スナップショット) | その時点のフォルダ全体の状態。写真を撮ったようなもの |
| diff(ディフ・差分) | 2つの時点を比べて、変わったところを表示したもの |
| .git(ドット・ギット) | 記録が保存されているフォルダ。ふだんは隠れている |

`.git` フォルダを消すと、記録もすべて消えます。中身はさわらないでください。
:::

---

## 3. commit と push の違い

:::note point
commit は「自分の PC にセーブ」、push は「そのセーブを GitHub に送る」です。
:::

### Animationで分かる commit と push

「次へ ▶」を押すと、1コマずつ進みます。

:::anim commit-push
![commitとpushの違い](images/git_commit_push.svg)
:::

| | commit | push |
|---|---|---|
| すること | 今の状態を記録する | 記録を GitHub に送る |
| 記録される場所 | 自分の PC | GitHub |
| ほかの人から見える? | 見えない | 見える |
| ネットは必要? | いらない | いる |

commit だけでは、記録はまだ自分の PC の中だけです。ほかの人に見せたいときや、PC が壊れたときに備えたいときは、push します。

commit は小まめに、push はひと区切りついたときに、というのがよくある使い方です。

:::note warn
「commit したのに GitHub に出てこない」ときは、ほとんどが **push 忘れ**です。
:::

:::more もっと知りたい人へ:よく出てくる表示

| 言葉 | 意味 |
|---|---|
| message(commit message) | その commit で何をしたかを書く説明文 |
| ahead of 'origin/main' by 1 commit | まだ push していない commit が、自分の PC に1つあるという表示 |
:::

---

## 4. stage の役割

:::note point
stage は「セーブに入れるものを選ぶかご」です。かごに入れたファイルだけが commit されます。
:::

### Animationで分かる stage

:::anim stage
![stageの役割](images/git_stage.svg)
:::

ファイルを2つ変えても、そのうち1つだけを記録したいことがあります。そのときは、記録したいファイルだけを stage に入れます。stage に入れることを **add** と言います。

**例**:a.txt と b.txt を両方変えたとき

1. a.txt だけを stage に入れる(add)
2. commit する → a.txt の変更だけが記録される
3. b.txt の変更は、記録されずにそのまま残る

関係ない変更が混ざらないので、あとで「この commit は何をしたのか」が分かりやすくなります。

ゲームでたとえると、不具合を直している途中で、確認用のコード(たとえば `Debug.Log`)を書き足したとします。記録したいのは「不具合の修正」だけです。このとき、修正したファイルだけを stage に入れれば、確認用のコードは記録されません。

図の3つの場所は、次の意味です。

| 図の名前 | 意味 | そこへ移す操作 |
|---|---|---|
| working directory | ふだんファイルを編集しているフォルダ | (ファイルを編集する) |
| stage | 次の commit に入れるものを置くかご | add |
| local repository | 記録がたまっていく場所(自分の PC の中) | commit |

:::note info
GitHub Desktop などのアプリでは、ファイルの横の**チェックボックス**が stage です。チェックを入れたファイルだけが commit されます。
:::

:::more もっと知りたい人へ:画面に出てくる言葉

| 言葉 | 意味 |
|---|---|
| staged(ステージド) | stage に入っていて、次の commit で記録される状態 |
| unstaged(アンステージド) | 変更はあるが、まだ stage に入っていない状態 |
| unstage(アンステージ) | stage から外すこと。変更は消えない |
| untracked(アントラックト) | 新しく作って、まだ一度も記録していないファイル |
| tracked(トラックト) | 記録の対象になっているファイル。一度 commit すると tracked になる |
:::

---

## 5. branch の仕組み

:::note point
branch は「セーブ枠を分けること」です。本編(main)をこわさずに、別の枠で新しいことを試せます。
:::

### Animationで分かる branch

:::anim branch
![branchの具体例](images/git_branch_example.svg)
:::

「**ログイン画面を新しく作る**」例で見てみます。最初は、main に `index.html` だけがあります。

1. 作業用の branch(`feature/login`)を作って、そこに移る
2. `login.html` を作って、commit する

すると、2つの branch の中身は次のように分かれます。

| branch | フォルダの中身 | 状態 |
|---|---|---|
| `main` | `index.html` | ログイン画面はまだ無い(動く状態のまま) |
| `feature/login` | `index.html`、`login.html` | ログイン画面を作っている途中 |

branch を切り替えると、**フォルダの中身も切り替わります**。

- `main` に切り替える → `login.html` がフォルダから見えなくなる
- `feature/login` に戻る → `login.html` がまた出てくる

ファイルが消えたわけではありません。`feature/login` の記録に残っているので、戻れば元どおりです。

**何がうれしいのか**

- 作っている途中でも、`main` は動く状態のまま
- 「別の不具合を今すぐ直して」と言われても、`main` から別の branch を作って直せる
- 完成したら、`main` に merge して取り込む
- 失敗したら、その branch を捨てるだけ。`main` には影響しない

:::note warn
branch を切り替える前に、**commit しておく**のが安全です。commit していない変更は、元に戻せないことがあります。
:::

:::more もっと知りたい人へ:よく出てくる言葉

| 言葉 | 意味 |
|---|---|
| feature(フィーチャー) | 新しい機能を作るための、作業用の branch。`feature/login` の `/` は、名前を整理するための区切り |
| switch / checkout(スイッチ / チェックアウト) | branch を切り替えること。checkout は古い呼び方だが、アプリでは今も使われる |
| master(マスター) | main の古い呼び方。役割は同じ |
| HEAD(ヘッド) | 今いる場所を示す目印。ふだんは「今いる branch」と覚えておけばよい |
| stash(スタッシュ) | commit していない変更を、一時的によけておくこと。あとで元に戻せる |

branch はファイルを丸ごとコピーしているわけではなく、commit に付けた「しおり」のようなものです。いくつ作っても重くなりません。
:::

:::more もっと知りたい人へ:commit しないまま切り替えるとどうなる?

commit していない変更があるまま branch を切り替えると、次のどちらかになります。

| 場合 | どうなるか |
|---|---|
| 切り替え先でも、同じファイルが変わっている | 変更が消えないように、Git が切り替えを止める |
| それ以外 | 変更がそのまま切り替え先に付いてくる(別の作業の変更が混ざる原因になる) |

まだ commit したくないときは、**stash** で変更をよけてから切り替えます。

GitHub Desktop では、変更があるまま切り替えると、「今の branch に残す(stash する)」か「切り替え先に持っていく」かを選ぶ画面が出ます。残した変更は **Stashed Changes** に表示されます。
:::

---

## 6. 開発の始めから終わりまでの流れ

:::note point
「コピーする → 枝を作る → セーブ → 送る → 確認してもらう → 合流」の順に進みます。
:::

### Animationで分かる開発の流れ

:::anim dev-flow
![開発開始から終了までの流れ](images/git_dev_flow.svg)
:::

| 順番 | やること | 場所 |
|---|---|---|
| ① clone | GitHub の repository を、自分の PC にコピーする(最初の1回だけ) | PC |
| ② branch を作る | 作業用の branch を作って、そこに移る | PC |
| ③ add → commit | ファイルを編集して、記録する | PC |
| ④ push | 作った branch を GitHub に送る | PC → GitHub |
| ⑤ Pull Request を作る | 「main に合流させてください」と頼む | GitHub |
| ⑥ 確認してもらう | 変更した内容を、ほかの人に見てもらう | GitHub |
| ⑦ merge | 問題なければ main に合流させる | GitHub |
| ⑧ 片付ける | 自分の PC の main を最新にして(pull)、使い終わった branch を消す | PC・GitHub |

次の作業は、また ② からくり返します。

:::note info
一人で作っているときも、Pull Request は便利です。合流させる前に、変更した内容を GitHub の画面でまとめて見直せるので、消し忘れや入れ忘れに気づけます。
:::

:::more もっと知りたい人へ:流れの中で出てくる言葉

| 言葉 | 意味 |
|---|---|
| origin(オリジン) | clone した元の場所。ふつうは GitHub の repository のこと |
| review(レビュー) | ほかの人に、変更した内容を確認してもらうこと(⑥) |
| fetch(フェッチ) | GitHub の最新の情報を見に行くだけで、自分の作業にはまだ取り込まないこと |
| conflict(コンフリクト) | 同じ場所を別々に変えたため、Git が自動で合流できなかった状態。直し方は [2.Git入門](../git/index.html) の「conflict とは」 |
| New pull request / Merge pull request | GitHub の画面にある、⑤ と ⑦ のボタン |
| Delete branch | GitHub の画面にある、使い終わった branch を消すボタン |
:::

:::more もっと知りたい人へ:① の前に、repository を用意するには

repository を用意する方法は2つあります。

- GitHub で新しい repository を作り(**New repository**)、それを clone する
- 自分の PC で作った repository を、GitHub Desktop の **Publish repository** で GitHub に送る

どちらでも、そのあとの ② からの流れは同じです。
:::

:::more もっと知りたい人へ:作業中に、ほかの人が main を変えたら

作業の途中で、ほかの人が main を変えることがあります。push や Pull Request の前に、最新の main を自分の branch に取り込んでおくと安全です。くわしくは [2.Git入門](../git/index.html) の「逆 merge とは」を見てください。

branch は、GitHub 上と自分の PC に別々にあります。GitHub 上の branch は、Pull Request を merge したあとの **Delete branch** ボタンで消せます。自分の PC の branch は、アプリで別に消します。
:::

---

## 7. Git を使うためのアプリ(GitHub Desktop・Sourcetree・Fork)

:::note point
はじめての人には、GitHub Desktop がおすすめです。どのアプリを使っても、中でしていることは同じです。
:::

Git は、ボタンを押して操作できるアプリを使うと、目で見ながら進められます。こうしたアプリを「**Git クライアント**」とも呼びます。

| | GitHub Desktop | Sourcetree | Fork |
|---|---|---|---|
| 作っているところ | GitHub | Atlassian | 個人の開発者 |
| 料金 | 無料 | 無料 | 有料(買い切り $59.99。無料で試せる) |
| 使える PC | Windows、Mac | Windows、Mac | Windows、Mac |
| 特徴 | 画面がシンプル。GitHub と使いやすい | 機能が多い。履歴を図で見られる | 動きが軽い。履歴と変更が見やすい |
| 向いている人 | はじめて Git を使う人 | 多くの操作をボタンでしたい人 | 慣れてきて、速さを重視したい人 |

料金などは、この資料を書いた時点の情報です。最新の情報は、各公式ページで確認してください。ボタンやメニューの名前は、[2.Git入門](../git/index.html) の「GUIツールの用語集」にもまとめています。

### GitHub Desktop

GitHub が作っている無料のアプリです。ボタンが少なく、迷いにくいのが特徴です。

![GitHub Desktop の画面](images/client_github_desktop_main.webp)

出典・ダウンロード: [GitHub Desktop 公式ページ](https://github.com/apps/desktop?locale=ja)(ページ上部のボタンから、Windows 版・Mac 版を選べます)

:::more もっと知りたい人へ:GitHub Desktop の画面に出てくる言葉

| 画面の名前 | 意味 |
|---|---|
| Current Repository | 今開いている repository |
| Current Branch | 今いる branch。ここで branch を作ったり切り替えたりする |
| Fetch origin / Pull origin / Push origin | GitHub とやりとりするボタン。状況に合わせて表示が変わる |
| Changes | まだ commit していない変更の一覧。ファイルの横のチェックが stage |
| History | commit の履歴の一覧 |
| Stashed Changes | 一時的によけておいた(stash した)変更 |
| Summary / Description | commit message の1行目(要約)と、くわしい説明 |
| Commit to ○○ | ○○ の branch に commit するボタン |

参照: [GitHub Desktop のドキュメント](https://docs.github.com/ja/desktop)
:::

### Sourcetree

Atlassian という会社が作っている無料のアプリです。機能が多く、履歴を branch ごとに色分けした図で見られます。

![Sourcetree の画面(履歴)](images/client_sourcetree_main.png)

![Sourcetree の画面(commit)](images/client_sourcetree_commit.png)

出典・ダウンロード: [Sourcetree 公式ページ](https://www.sourcetreeapp.com/)

:::more もっと知りたい人へ:Sourcetree の画面に出てくる言葉

| 画面の名前 | 意味 |
|---|---|
| Commit / Pull / Push | 上にある、それぞれの操作のボタン |
| Branch / Merge | branch を作るボタンと、merge のボタン |
| Shelve / Stash | commit していない変更を、一時的によけておくこと |
| File status | まだ commit していない変更の一覧(GitHub Desktop の Changes にあたる) |
| History | commit の履歴を図で表示する画面。左の Graph の線が、branch の分かれ方と合流を表す |
| BRANCHES / REMOTES / TAGS | branch の一覧、GitHub など預け先の一覧、tag(commit に付けた目印)の一覧 |
| Staged files / Unstaged files | stage に入っているファイル / まだ入っていないファイル |
| Commit message | commit の説明文を書く欄 |
:::

### Fork

個人の開発者が作っている有料のアプリです(無料で試せます)。動きが軽く、履歴や変更が見やすいのが特徴です。

![Fork の画面(履歴)](images/client_fork_main.jpg)

![Fork の画面(commit)](images/client_fork_commit.jpg)

出典・ダウンロード: [Fork 公式ページ](https://git-fork.com/)(「Download Fork for Windows」「Download Fork for Mac」のボタンがあります)

:::more もっと知りたい人へ:Fork の画面に出てくる言葉

| 画面の名前 | 意味 |
|---|---|
| Fetch / Pull / Push / Stash | 上にある、それぞれの操作のボタン |
| New Branch | 新しい branch を作るボタン |
| Changes | まだ commit していない変更の一覧。( )の数字は、変更があるファイルの数 |
| All Commits | すべての commit の履歴を図で表示する画面 |
| Starred | よく使う branch に星を付けて、上にまとめておく場所 |
| Branches / Remotes / Tags / Stashes | branch、預け先、tag、よけておいた変更の、それぞれの一覧 |
| Unstaged / Staged | stage にまだ入っていない変更 / 入っている変更。Stage / Unstage のボタンで行き来させる |
| Discard | commit していない変更を捨てる |
| Amend | 直前の commit をやり直す。**push したあとの commit には使わない**(GitHub の記録と食い違うため) |
| Commit ○ Files | ○ 個のファイルを commit するボタン |
:::

:::more 参照した URL

| 内容 | URL |
|---|---|
| GitHub Desktop 公式ページ(画面の画像・ダウンロード) | <https://github.com/apps/desktop?locale=ja> |
| GitHub Desktop のドキュメント | <https://docs.github.com/ja/desktop> |
| Sourcetree 公式ページ(画面の画像・ダウンロード) | <https://www.sourcetreeapp.com/> |
| Fork 公式ページ(画面の画像・料金・ダウンロード) | <https://git-fork.com/> |

画面の画像は、各公式ページに載っているものです。アプリのバージョンや PC(Windows / Mac)によって、ボタンの位置や名前が少し違うことがあります。
:::
