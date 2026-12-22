# 3.クッキークリッカーを作ってみよう

## 目次

:::toc

クッキーを押すと枚数が増えるゲームを、**2D プロジェクト**で作ります。まず1つのスクリプトで動かし、そのあと、同じ動きのままコードを**役割ごとに分けて**いきます。

:::note info
画面は Unity 6.3(英語表示)です。先に [1.Unity用のC#基礎](../unity-csharp/) と [2.Unityの基礎用語](../unity-terms/) を読んでおくと、進めやすくなります。
:::

---

## 下準備

:::note point
ゲームで使うクッキーの画像を、先にダウンロードしておきます。
:::

<a class="download" href="images/cookie.png" download="cookie.png"><img src="images/cookie.png" alt="ゲームで使うクッキーの画像" width="512" height="512"><span>クッキーの画像をダウンロード</span></a>

ファイル名は `cookie.png` です。背景は透明なので、そのままゲームに使えます。

:::note info
ボタンを押しても保存できないときは、画像を**右クリック**(スマホは長押し)して保存してください。
:::

---

## STEP 1：1つのスクリプトで作る

:::note point
まずは、きれいに書くことより「動くこと」を目指します。
:::

### 1. 完成イメージ

![完成したクッキークリッカーの画面。クッキーが15枚、1回のクリックで3枚増える](images/play.png)

| 操作 | 起きること |
|---|---|
| クッキーを押す | クッキーが増える(最初は1枚ずつ) |
| Upgrade(強化)を押す | 1回で増える量が **+1** される |

### 2. 2Dプロジェクトを作る

1. Unity Hub で **New project** を押す
2. テンプレートから **Universal 2D** を選ぶ
3. 名前を `CookieClicker` にして作成する

### 3. クッキーの画像を入れる

1. [下準備](#sec1)でダウンロードした `cookie.png` を、Unity の Project ウィンドウにドラッグして入れる
2. 入れた画像を選び、Inspector を下のように設定する
3. Inspector の下のほうにある **Apply** を押す

:::shot images/sprite_mode.png cookie.png を選んだときの Inspector
1 Texture Type @ 20,6,414,24,L | `Sprite (2D and UI)` にする。2D の絵として使う設定
2 Sprite Mode @ 20,66,414,24,L | `Single` にする。1枚の画像を、1つの絵として使う設定
:::

### 4. 画面を作る

**Hierarchy の「+」→ UI (Canvas)** から、次の4つを作って名前を変えます。

| 名前 | 作る物 | Pos Y | Width | Height |
|---|---|---|---|---|
| `CookieButton` | Button - TextMeshPro | 50 | 440 | 440 |
| `UpgradeButton` | Button - TextMeshPro | -430 | 440 | 120 |
| `CookieText` | Text - TextMeshPro | 420 | 1000 | 120 |
| `PowerText` | Text - TextMeshPro | -260 | 1000 | 100 |

Pos X は、どれも 0 にします。

:::note info
はじめて作るときに「TMP Importer」という画面が出たら、**Import TMP Essentials** を押して閉じます。文字を表示するための準備です。
:::

最後に、空の物を1つ作ります。Hierarchy の「+」→ **Create Empty** で、名前は `CookieGame` にします。

:::shot images/hierarchy.png 完成した Hierarchy
1 Canvas @ 58,115,296,20,L | ボタンや文字を置く場所。最初のボタンと一緒に自動で作られる
2 ボタンと文字 @ 78,135,276,100,R | 4つとも Canvas の中に入れる
3 CookieGame @ 72,255,282,20,L | あとでスクリプトを付ける物。Canvas の外に置く
:::

続けて、見た目を整えます。

| 選ぶ物 | 設定 |
|---|---|
| Canvas | Canvas Scaler を下の画面のようにする |
| CookieButton | Image の **Source Image** に cookie.png をドラッグし、**Image Type** を `Simple` にする。中の Text (TMP) は消す |
| UpgradeButton | 中の Text (TMP) の文字を `Upgrade`、Font Size を 60 にする |
| CookieText | 文字を `Cookies: 0`、Font Size を 100、文字の位置を中央にする |
| PowerText | 文字を `+1 / click`、Font Size を 64、文字の位置を中央にする |

:::shot images/canvas_scaler.png Canvas の Canvas Scaler
1 UI Scale Mode @ 20,31,414,24,L | `Scale With Screen Size` にする。画面の大きさに合わせて、ボタンや文字も大きさが変わる
2 Reference Resolution @ 20,66,414,24,L | X を 1920、Y を 1080 にする。大きさを決めるときの基準
:::

:::note warn
最初から入っている文字の素材(フォント)では、**日本語は表示できません**。そのため、この資料では画面の文字を英語にしています。
:::

### 5. スクリプトを書く

`CookieGame` という名前でスクリプトを作り、次のコードを書きます。

:::code CookieGame.cs(全体)
using TMPro;
using UnityEngine;

public class CookieGame : MonoBehaviour
{
    [SerializeField]
    private TMP_Text cookieText;
    [SerializeField]
    private TMP_Text powerText;

    private int [[1:cookies]] = 0;
    private int [[2:power]] = 1;

    void Start()
    {
        cookieText.text = "Cookies: " + cookies;
        powerText.text = "+" + power + " / click";
    }

    public void [[3:OnCookieClick]]()
    {
        cookies = cookies + power;
        cookieText.[[5:text]] = "Cookies: " + cookies;
    }

    public void [[4:OnUpgradeClick]]()
    {
        power = power + 1;
        powerText.text = "+" + power + " / click";
    }
}
--- 用語
1 cookies | 今のクッキーの枚数
2 power | 1回のクリックで増える量
3 OnCookieClick | クッキーを押したときの処理
4 OnUpgradeClick | 強化ボタンを押したときの処理
5 text | 画面に出す文字。書き換えると、表示が変わる
:::

:::note info
`TMP_Text` は、TextMeshPro の文字を入れるデータ型です。使うには、1行目の `using TMPro;` が必要です。
:::

### 6. ボタンと文字をつなぐ

書いたスクリプトを、Hierarchy の `CookieGame` にドラッグして付けます。次に、使う文字を Inspector に入れます。

:::shot images/cookie_game.png CookieGame の Inspector
1 Cookie Text @ 20,56,430,24,L | Hierarchy の `CookieText` をドラッグして入れる
2 Power Text @ 20,81,430,24,L | Hierarchy の `PowerText` をドラッグして入れる
:::

最後に、ボタンを押したときに動く処理を選びます。`CookieButton` を選び、Button の **On Click ()** を設定します。

:::shot images/on_click.png CookieButton の On Click
1 + @ 353,98,32,24 | 最初に押す。設定する行が増える
2 物を入れる欄 @ 48,61,116,25,L | Hierarchy の `CookieGame` をドラッグして入れる
3 動かす処理 @ 168,36,258,24,R | **CookieGame → OnCookieClick ()** を選ぶ
:::

`UpgradeButton` も同じようにして、**CookieGame → OnUpgradeClick ()** を選びます。

:::note warn
一覧に `OnCookieClick` が出ないときは、メソッドに `public` が付いているか、欄に入れたのがスクリプトのファイルではなく **Hierarchy の CookieGame** かを確かめてください。
:::

### 7. 遊んでみる

Ctrl + S(Mac は Command + S)で保存し、▶(再生)を押します。

| 順番 | 操作 | 表示 |
|---|---|---|
| 1 | クッキーを3回押す | `Cookies: 3` |
| 2 | Upgrade を2回押す | `+3 / click` |
| 3 | クッキーを4回押す | `Cookies: 15` |

3 + (3 × 4) = 15 枚になれば成功です。これでゲームは完成です。

### STEP 1 の結論

ゲームは動きました。でも、**1つのスクリプトの中に色々な機能を入れると、あとで不都合が起きてしまいます。**

今の `CookieGame` には、データ・計算・画面の表示が全部入っています。このまま機能を足していくと、次のように困ります。

- どこに何が書いてあるか、分かりにくくなる
- 1か所を直しただけで、ほかの機能まで動かなくなることがある
- 何人かで作ると、同じファイルの編集がぶつかる

:::note point
STEP 2 からは、この不都合を解消していきます。
:::

| STEP | すること |
|---|---|
| STEP 2 | 何が問題なのかを、くわしく知る |
| STEP 3 | 1つのスクリプトの中で、役割ごとに分ける |
| STEP 4 | 役割ごとに、別々のファイルに分ける |

変えるのは、中のコードの整理だけです。**ゲームの動きは、STEP 3 で分けても変わりません。**

### まとめ問題

:::quiz
`power` が 3 のとき、クッキーを2回押すと何枚増えますか？
--- 選択肢
- [ ] 2枚
- [ ] 3枚
- [x] 6枚
--- 解説
1回のクリックで `power` の数だけ増えます。3枚が2回なので、6枚です。
:::

:::quiz
ボタンを押したときに動かす処理を選ぶのは、どこですか？
--- 選択肢
- [ ] Rect Transform
- [x] Button の On Click ()
- [ ] Canvas Scaler
--- 解説
On Click () に物を入れて、その物が持つメソッドを選びます。選べるのは `public` のメソッドです。
:::

---

## STEP 2：ゴッドクラスの問題点

:::note point
ゴッドクラスは、1つで何でもやってしまうクラスです。避けたほうがよい失敗です。
:::

STEP 1 で書いたように、**1つのクラスの中に色々な機能を実装してしまうこと**を「**ゴッドクラス**」といいます。

ゴッドクラスは、定番の**アンチパターン(失敗の定番)** です。多くの人が同じ失敗をして困ってきたので、名前が付いています。

### 8. ゴッドクラスとは？

英語では God Class と書き、「神クラス」とも呼ばれます。「何でもできる神様」のように、**たくさんの役割を1つに詰め込んだクラス**です。

STEP 1 の `CookieGame` を、役割ごとに色分けしてみます。

:::code CookieGame.cs(一部)
private int [[1:cookies]] = 0;
private int [[1:power]] = 1;

public void OnCookieClick()
{
    [[2:cookies = cookies + power;]]
    [[3:cookieText.text = "Cookies: " + cookies;]]
}

public void OnUpgradeClick()
{
    [[2:power = power + 1;]]
    [[3:powerText.text = "+" + power + " / click";]]
}
--- 用語
1 データ | 覚えておく数値
2 内部処理 | 数値の計算
3 見た目処理 | 画面の表示
:::

短いコードの中に、もう**3つの役割**が混ざっています。

:::note info
この大きさなら、まだ困りません。困るのは、お店・音・セーブなどを**同じクラスに足し続けたとき**です。小さいうちに、分け方を練習しておきます。
:::

### 9. 3つの問題点

:::problem 1 何をしているクラスか、追いづらい
- 1つの処理を探すために、長いコードを全部読むことになる
- 計算だけを試したくても、画面の文字まで用意しないと動かせない(**テストが難しい**)
- 計算だけを別のゲームで使いたくても、取り出せない(**再利用が難しい**)
:::

:::problem 2 直したときの影響が見えにくい
- 表示を直したつもりが、計算まで変えてしまうことがある
- どこまで確かめればよいか分からず、**バグが入り込みやすい**
:::

:::problem 3 チームで編集がぶつかりやすい
- 計算を直す人も、見た目を直す人も、同じファイルを編集する
- その結果、**コンフリクト(競合)** が起きやすくなる
:::

:::note info
コンフリクトは、同じ所を2人が別々に変えて、Git が自動でまとめられない状態です。直し方は [2.Git入門](../git/) で説明しています。
:::

### まとめ問題

:::quiz
ゴッドクラスの説明として、正しいのはどれですか？
--- 選択肢
- [ ] とても速く動くクラス
- [x] たくさんの役割を1つに詰め込んだクラス
- [ ] Unity に最初から入っているクラス
--- 解説
名前は強そうですが、ほめ言葉ではありません。役割が多すぎて、扱いにくいクラスのことです。
:::

:::quiz
2人が、計算と見た目を同時に直します。ゴッドクラスだと起きやすいのはどれですか？
--- 選択肢
- [x] 同じファイルを編集して、コンフリクトが起きる
- [ ] ゲームの画面が小さくなる
- [ ] Unity が日本語で表示される
--- 解説
役割ごとにファイルが分かれていれば、別々のファイルを編集できるので、ぶつかりにくくなります。
:::

---

## STEP 3：1つのスクリプトの中で分ける

:::note point
ファイルは1つのまま、中身を「データ・内部処理・見た目処理」に分けます。
:::

### 10. 3つの役割

| 役割 | 名前 | 使う物 | 担当 |
|---|---|---|---|
| データ | `CookieModel` | struct | 枚数と、増える量を持つ |
| 内部処理 | `CookieLogic` | class | 計算する |
| 見た目処理 | `CookieView` | class | 画面に表示する |

`CookieGame` には、クリックを受け取って**3つをつなぐ仕事**だけが残ります。

![CookieGameが、Logicに計算を頼み、結果をModelに入れ、Viewに表示を頼む流れ](images/roles.svg)

一度に全部は変えません。**1つ分けたら再生して、同じ動きかを確かめます。**

### 11. データを分ける(Model)

**struct** は、関係のある値をひとまとめにする入れ物です([構造体の説明](../unity-csharp/#item19))。`CookieGame` の `{ }` の**外側(ファイルの一番下)** に書きます。

:::code CookieGame.cs の一番下に追加
public [[1:struct]] CookieModel
{
    public int [[2:cookies]];
    public int [[2:power]];
}
--- 用語
1 struct | 値をまとめる入れ物を作る。「構造体」とも呼ぶ
2 まとめる値 | 枚数と、1回で増える量
:::

`CookieGame` の中では、2つの変数を `model` 1つに置きかえます。

:::code CookieGame の中(変わる所)
private CookieModel [[1:model]];

void Start()
{
    [[2:model.cookies]] = 0;
    [[2:model.power]] = 1;
    // 表示の2行は、下と同じように直す
}

public void OnCookieClick()
{
    model.cookies = model.cookies + model.power;
    cookieText.text = "Cookies: " + model.cookies;
}
--- 用語
1 model | データをまとめて入れておく変数
2 model.○○ | まとめた値の1つを使う書き方
:::

:::more ここまでの全体のコード
```csharp
using TMPro;
using UnityEngine;

public class CookieGame : MonoBehaviour
{
    [SerializeField]
    private TMP_Text cookieText;
    [SerializeField]
    private TMP_Text powerText;

    private CookieModel model;

    void Start()
    {
        model.cookies = 0;
        model.power = 1;
        cookieText.text = "Cookies: " + model.cookies;
        powerText.text = "+" + model.power + " / click";
    }

    public void OnCookieClick()
    {
        model.cookies = model.cookies + model.power;
        cookieText.text = "Cookies: " + model.cookies;
    }

    public void OnUpgradeClick()
    {
        model.power = model.power + 1;
        powerText.text = "+" + model.power + " / click";
    }
}

public struct CookieModel
{
    public int cookies;
    public int power;
}
```
:::

### 12. 内部処理を分ける(Logic)

計算だけをするクラスを、ファイルの一番下に足します。

:::code CookieGame.cs の一番下に追加
public class [[1:CookieLogic]]
{
    public CookieModel NewGame()
    {
        CookieModel model = new CookieModel();
        model.cookies = 0;
        model.power = 1;
        return model;
    }

    public CookieModel Click([[2:CookieModel model]])
    {
        model.cookies = model.cookies + model.power;
        [[3:return model;]]
    }

    public CookieModel Upgrade(CookieModel model)
    {
        model.power = model.power + 1;
        return model;
    }
}
--- 用語
1 CookieLogic | 計算の担当。画面の文字は1つも出てこない
2 引数 | 今のデータを受け取る
3 戻り値 | 計算したあとのデータを返す
:::

`CookieGame` は、計算を `logic` に頼みます。

:::code CookieGame の中(変わる所)
private CookieLogic logic;

void Start()
{
    logic = [[1:new CookieLogic()]];
    model = logic.NewGame();
    // 表示の2行は、そのまま
}

public void OnCookieClick()
{
    [[2:model =]] [[3:logic.Click(model)]];
    cookieText.text = "Cookies: " + model.cookies;
}

public void OnUpgradeClick()
{
    model = logic.Upgrade(model);
    powerText.text = "+" + model.power + " / click";
}
--- 用語
1 new | クラスから、実際に使う物(インスタンス)を作る
2 受け取る | 返ってきたデータで、`model` を新しくする
3 頼む | 今のデータを渡して、計算してもらう
:::

:::note warn
struct をメソッドに渡すと、**コピー**が渡されます。`model =` を書き忘れると、コピーだけが増えて、画面の枚数は増えません。
:::

:::more ここまでの全体のコード
```csharp
using TMPro;
using UnityEngine;

public class CookieGame : MonoBehaviour
{
    [SerializeField]
    private TMP_Text cookieText;
    [SerializeField]
    private TMP_Text powerText;

    private CookieModel model;
    private CookieLogic logic;

    void Start()
    {
        logic = new CookieLogic();
        model = logic.NewGame();
        cookieText.text = "Cookies: " + model.cookies;
        powerText.text = "+" + model.power + " / click";
    }

    public void OnCookieClick()
    {
        model = logic.Click(model);
        cookieText.text = "Cookies: " + model.cookies;
    }

    public void OnUpgradeClick()
    {
        model = logic.Upgrade(model);
        powerText.text = "+" + model.power + " / click";
    }
}

public struct CookieModel
{
    public int cookies;
    public int power;
}

public class CookieLogic
{
    public CookieModel NewGame()
    {
        CookieModel model = new CookieModel();
        model.cookies = 0;
        model.power = 1;
        return model;
    }

    public CookieModel Click(CookieModel model)
    {
        model.cookies = model.cookies + model.power;
        return model;
    }

    public CookieModel Upgrade(CookieModel model)
    {
        model.power = model.power + 1;
        return model;
    }
}
```
:::

### 13. 見た目処理を分ける(View)

表示だけをするクラスを、ファイルの一番下に足します。

:::code CookieGame.cs の一番下に追加
public class CookieView
{
    private TMP_Text cookieText;
    private TMP_Text powerText;

    public [[1:CookieView]](
        TMP_Text cookie,
        TMP_Text power)
    {
        cookieText = cookie;
        powerText = power;
    }

    public void [[2:Show]](CookieModel model)
    {
        cookieText.text = "Cookies: " + model.cookies;
        powerText.text = "+" + model.power + " / click";
    }
}
--- 用語
1 コンストラクター | クラスと同じ名前の処理。`new` したときに1回だけ動く。ここで、使う文字を受け取る
2 Show | 受け取ったデータを、画面に表示する
:::

これで `CookieGame` は、**頼むだけ**のクラスになりました。

:::code CookieGame クラス(全体)
public class CookieGame : MonoBehaviour
{
    [SerializeField]
    private TMP_Text cookieText;
    [SerializeField]
    private TMP_Text powerText;

    private CookieModel model;
    private CookieLogic logic;
    private CookieView view;

    void Start()
    {
        [[1:logic = new CookieLogic();]]
        [[1:view = new CookieView(]]
            [[1:cookieText, powerText);]]
        [[2:model = logic.NewGame();]]
        [[3:view.Show(model);]]
    }

    public void OnCookieClick()
    {
        [[2:model = logic.Click(model);]]
        [[3:view.Show(model);]]
    }

    public void OnUpgradeClick()
    {
        [[2:model = logic.Upgrade(model);]]
        [[3:view.Show(model);]]
    }
}
--- 用語
1 準備 | 3つの担当を用意する
2 計算を頼む | Logic の仕事。結果は Model に入る
3 表示を頼む | View の仕事
:::

:::more ここまでの全体のコード
```csharp
using TMPro;
using UnityEngine;

public class CookieGame : MonoBehaviour
{
    [SerializeField]
    private TMP_Text cookieText;
    [SerializeField]
    private TMP_Text powerText;

    private CookieModel model;
    private CookieLogic logic;
    private CookieView view;

    void Start()
    {
        logic = new CookieLogic();
        view = new CookieView(
            cookieText, powerText);
        model = logic.NewGame();
        view.Show(model);
    }

    public void OnCookieClick()
    {
        model = logic.Click(model);
        view.Show(model);
    }

    public void OnUpgradeClick()
    {
        model = logic.Upgrade(model);
        view.Show(model);
    }
}

public struct CookieModel
{
    public int cookies;
    public int power;
}

public class CookieLogic
{
    public CookieModel NewGame()
    {
        CookieModel model = new CookieModel();
        model.cookies = 0;
        model.power = 1;
        return model;
    }

    public CookieModel Click(CookieModel model)
    {
        model.cookies = model.cookies + model.power;
        return model;
    }

    public CookieModel Upgrade(CookieModel model)
    {
        model.power = model.power + 1;
        return model;
    }
}

public class CookieView
{
    private TMP_Text cookieText;
    private TMP_Text powerText;

    public CookieView(
        TMP_Text cookie,
        TMP_Text power)
    {
        cookieText = cookie;
        powerText = power;
    }

    public void Show(CookieModel model)
    {
        cookieText.text = "Cookies: " + model.cookies;
        powerText.text = "+" + model.power + " / click";
    }
}
```
:::

### まとめ問題

:::quiz
「クッキーの枚数を計算する」のは、どの担当ですか？
--- 選択肢
- [ ] CookieModel
- [x] CookieLogic
- [ ] CookieView
--- 解説
Model は値を持つだけ、View は表示するだけです。計算は Logic が担当します。
:::

:::quiz
`model = logic.Click(model);` を `logic.Click(model);` に変えると、どうなりますか？
--- 選択肢
- [ ] 2倍に増える
- [ ] コードの間違いとして、再生できなくなる
- [x] 押しても枚数が増えない
--- 解説
struct はコピーが渡されます。返ってきたデータを `model` に入れないと、元の枚数は変わりません。エラーも出ないので、気づきにくい間違いです。
:::

---

## STEP 4：別々のファイルに分ける

:::note point
役割ごとに分けてあるので、あとは切り取って、新しいファイルに移すだけです。
:::

### 14. ファイルに切り分ける

1. Project ウィンドウで右クリックし、**Create → Scripting → Empty C# Script** を選ぶ
2. 名前を `CookieModel` にする
3. 最初から書いてあるコードを消し、`CookieGame.cs` から `CookieModel` を**切り取って貼り付ける**
4. `CookieLogic` と `CookieView` も、同じように移す
5. すべてのファイルを保存して、Unity に戻る

:::shot images/scripts.png 分けたあとの Project ウィンドウ
1 CookieGame @ 20,40,80,104 | 3つをつなぐ。物に付けるのは、これだけ
2 CookieLogic @ 115,40,80,104 | 内部処理
3 CookieModel @ 210,40,80,104 | データ
4 CookieView @ 305,40,80,104 | 見た目処理
:::

:::more CookieGame.cs(全体)
```csharp
using TMPro;
using UnityEngine;

public class CookieGame : MonoBehaviour
{
    [SerializeField]
    private TMP_Text cookieText;
    [SerializeField]
    private TMP_Text powerText;

    private CookieModel model;
    private CookieLogic logic;
    private CookieView view;

    void Start()
    {
        logic = new CookieLogic();
        view = new CookieView(
            cookieText, powerText);
        model = logic.NewGame();
        view.Show(model);
    }

    public void OnCookieClick()
    {
        model = logic.Click(model);
        view.Show(model);
    }

    public void OnUpgradeClick()
    {
        model = logic.Upgrade(model);
        view.Show(model);
    }
}
```
:::

:::more CookieModel.cs(全体)
```csharp
public struct CookieModel
{
    public int cookies;
    public int power;
}
```
:::

:::more CookieLogic.cs(全体)
```csharp
public class CookieLogic
{
    public CookieModel NewGame()
    {
        CookieModel model = new CookieModel();
        model.cookies = 0;
        model.power = 1;
        return model;
    }

    public CookieModel Click(CookieModel model)
    {
        model.cookies = model.cookies + model.power;
        return model;
    }

    public CookieModel Upgrade(CookieModel model)
    {
        model.power = model.power + 1;
        return model;
    }
}
```
:::

:::more CookieView.cs(全体)
```csharp
using TMPro;

public class CookieView
{
    private TMP_Text cookieText;
    private TMP_Text powerText;

    public CookieView(
        TMP_Text cookie,
        TMP_Text power)
    {
        cookieText = cookie;
        powerText = power;
    }

    public void Show(CookieModel model)
    {
        cookieText.text = "Cookies: " + model.cookies;
        powerText.text = "+" + model.power + " / click";
    }
}
```
:::

:::note warn
`CookieView.cs` の1行目には、`using TMPro;` が必要です。`using` は、**ファイルごとに**書きます。
:::

`CookieGame` のファイル名は変えていないので、Inspector やボタンの設定は**そのまま使えます**。再生して、STEP 1 と同じように 15 枚になるか確かめましょう。

### 15. 強化に値段をつける

分けた効果を試します。強化に「**今の増える量 × 10枚**」の値段をつけます。変えるのは `CookieLogic.cs` の **Upgrade だけ**です。

:::code CookieLogic.cs の Upgrade
public CookieModel Upgrade(CookieModel model)
{
    int [[1:cost]] = model.power * 10;
    if ([[2:model.cookies < cost]])
    {
        [[3:return model;]]
    }

    [[4:model.cookies = model.cookies - cost;]]
    model.power = model.power + 1;
    return model;
}
--- 用語
1 cost | 強化の値段。最初は 1 × 10 で 10枚
2 足りるか調べる | 枚数が値段より少ないとき
3 何もしない | データを変えずに返して、ここで終わる
4 支払う | 値段の分だけ、枚数を減らす
:::

`CookieGame` も `CookieView` も、**1行も変えていません**。クッキーを12枚ためて Upgrade を押すと、`Cookies: 2`、`+2 / click` になります。

### 16. 問題はどう変わった？

STEP 2 で見た**3つの問題点**が、分けたことでどう直ったのかを確かめます。色は、STEP 2 の問題と同じです。

:::problem 1 何をしているクラスか、追いづらい
--- 分ける前
計算も表示も `CookieGame` の中。探すには、全部読むしかなかった
--- 分けたあと
- 計算は `CookieLogic`、表示は `CookieView`。**名前を見れば、開くファイルが分かる**
- `CookieLogic` は画面の文字を使わないので、計算だけを**テスト**したり、別のゲームで**再利用**したりしやすい
:::

:::problem 2 直したときの影響が見えにくい
--- 分ける前
計算と表示が隣どうし。片方を直すと、もう片方まで変えてしまうことがあった
--- 分けたあと
強化の値段をつけたとき、直したのは `CookieLogic` だけ。**確かめる場所がしぼれるので、バグに気づきやすい**
:::

:::problem 3 チームで編集がぶつかりやすい
--- 分ける前
計算を直す人も、見た目を直す人も、同じ `CookieGame.cs` を編集していた
--- 分けたあと
計算は `CookieLogic.cs`、見た目は `CookieView.cs`。**別々のファイルなので、コンフリクトが起きにくい**
:::

:::note point
役割ごとに分けると、「探しやすい・直しやすい・ぶつかりにくい」コードになります。
:::

### まとめ問題

:::quiz
「Cookies:」の表示を「Cookie:」に変えたいとき、どのファイルを直しますか？
--- 選択肢
- [ ] CookieModel.cs
- [ ] CookieLogic.cs
- [x] CookieView.cs
--- 解説
画面の表示は View の担当です。直す場所がすぐ分かるのが、役割を分ける良さです。
:::

:::quiz
分けたあと、Hierarchy の物に付けるスクリプトはどれですか？
--- 選択肢
- [x] CookieGame だけ
- [ ] CookieView だけ
- [ ] 4つ全部
--- 解説
物に付けられるのは `MonoBehaviour` が付いたクラスです。ほかの3つは、`CookieGame` が中で使います。
:::
