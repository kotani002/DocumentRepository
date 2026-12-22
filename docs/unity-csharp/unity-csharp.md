# 1.Unity用のC#基礎

## 目次

:::toc

はじめて Unity でプログラムを書く人のためのページです。C# の基本を、HP・ダメージ・スコアなど、**ゲームでよく使う例**で説明します。

:::note info
STEP 2 からは、コードの中の用語に**番号と色**が付いています。コードのすぐ下にある、同じ番号の説明を見てください。
:::

各 STEP の最後には、3択の**まとめ問題**があります。選択肢を押すと、正解かどうかが分かります。

---

## STEP 1：プログラミングの基本

:::note point
C# は、Unity に「何を・いつするか」を伝えるための言葉です。
:::

### 1. C#とは？

**プログラムを書くための言葉(プログラミング言語)の1つ**です。「シーシャープ」と読みます。

Unity では、ゲームの動きを C# で書きます。

### 2. プログラムとは？

**コンピューターへの指示を、順番に書いたもの**です。

コンピューターは、書かれた指示を**上から順番に**実行します。たとえば「敵に当たった」ときの指示は、次のようになります。

1. HP を 10 減らす
2. 画面の HP の表示を変える
3. HP が 0 なら、ゲームオーバーにする

書いていないことは実行されません。順番を間違えると、結果も変わります。

### 3. UnityとC#の関係

**Unity はゲームを作る道具、C# はその中の物を動かす指示**です。

| | 担当すること | 例 |
|---|---|---|
| Unity | 物を置く、絵や音を出す、重力や当たり判定を計算する | 床とプレイヤーを画面に置く |
| C# | いつ・何が・どうなるかを決める | 敵に当たったら HP を減らす |

C# を書いたファイルを**スクリプト**と呼びます。スクリプトは、Unity に置いた物に付けると動きます。

### 4. スクリプトの作成方法

**スクリプトは「作る → 書く → 物に付ける → 再生する」の順で動かします。**

1. Project ウィンドウの何もない所を右クリックする
2. 下の表のメニューを選び、名前を `Player` にする
3. できたファイルをダブルクリックして開き、コードを書いて保存する
4. Hierarchy ウィンドウの物(例: Cube)に、スクリプトをドラッグして付ける
5. 画面上の ▶(再生)ボタンを押す

| Unity のバージョン | メニュー |
|---|---|
| Unity 6 | Create → Scripting → MonoBehaviour Script |
| Unity 2022 以前 | Create → C# Script |

:::code Player.cs(スクリプトの全体)
using UnityEngine;

public class [[1:Player]] : MonoBehaviour
{
    void Start()
    {
        // ここにコードを書く
        [[2:Debug.Log]]("こんにちは")[[3:;]]
    }
}
--- 結果
こんにちは
--- 用語
1 クラス名 | スクリプトの名前。**ファイル名と同じ**にする
2 Debug.Log | ( ) の中身を Console ウィンドウに表示する。動きを確かめるときに使う
3 セミコロン | 「1つの指示はここまで」の印。文の終わりに付ける
:::

:::note info
STEP 2〜5 の短いコードは、上の「ここにコードを書く」の場所(`Start` の `{ }` の中)に書くと試せます。`using` や `class` から始まるコードは、書く場所をその項目で説明します。
:::

:::note warn
記号や英字は**半角**で書きます。大文字と小文字は別の文字として扱われます(`debug.log` と書くとエラーになります)。
:::

### まとめ問題

:::quiz
C# とは何ですか？
--- 選択肢
- [ ] 絵を描くためのアプリ
- [x] プログラムを書くための言葉
- [ ] ゲームを配信するサイト
--- 解説
C# はプログラミング言語の1つです。Unity では、ゲームの動きを C# で書きます。
:::

:::quiz
プログラムの指示は、ふつうどの順番で実行されますか？
--- 選択肢
- [x] 上から順番に
- [ ] 下から順番に
- [ ] 毎回ばらばらに
--- 解説
コンピューターは、書かれた指示を上から順番に実行します。順番を間違えると、結果も変わります。
:::

:::quiz
「敵に当たったら HP を減らす」という動きを決めるのはどれですか？
--- 選択肢
- [ ] Hierarchy ウィンドウ
- [ ] Project ウィンドウ
- [x] C# で書いたスクリプト
--- 解説
「いつ・何が・どうなるか」を決めるのは C# です。2つのウィンドウは、物やファイルの一覧を見る場所です。
:::

:::quiz
スクリプトを書いて保存しました。動かすために、再生の前にすることはどれですか？
--- 選択肢
- [ ] Console に文字を入力する
- [x] ゲームの中の物に付ける
- [ ] スクリプトの名前を消す
--- 解説
スクリプトは、Hierarchy の物に付けると動きます。作っただけでは実行されません。
:::

---

## STEP 2：データを扱う

:::note point
変数は「名前を付けた箱」、データ型は「箱に入る物の種類」、代入は「箱に入れること」です。
:::

### 5. 変数とは？

**数や文字を入れておく、名前付きの箱**です。HP のように、ゲーム中に変わる値を覚えておくために使います。

:::code HP を覚えておく
int [[1:hp]] = 100;
Debug.Log([[1:hp]]);
--- 結果
100
--- 用語
1 変数 | `hp` という名前の箱。名前を書くと、中に入っている `100` を使える
:::

箱の名前は自分で決めます。`a` よりも `hp` や `score` のように、**中身が分かる名前**にします。

### 6. データ型とは？

**箱に入れる物の種類**です。変数を作るときは、名前の前に必ずデータ型を書きます。

:::code よく使う4つのデータ型
[[1:int]] hp = 100;
[[2:float]] speed = 5.5f;
[[3:string]] playerName = "ゆうしゃ";
[[4:bool]] isDead = false;
--- 用語
1 整数 | 小数点のない数。HP、スコア、個数など
2 小数 | 小数点のある数。速さ、時間など。数の後ろに `f` を付ける
3 文字列 | 文字の並び。名前、セリフなど。`" "` で囲む
4 真偽値 | `true`(はい)か `false`(いいえ)のどちらか。死んだかどうかなど
:::

:::note warn
種類が違う物は入りません。`int hp = "100";` は、`"100"` が文字列なのでエラーになります。
:::

### 7. 代入とは？

**箱に値を入れること**です。`=` は「等しい」ではなく、「**右の値を左の箱に入れる**」という意味です。

:::code スコアを入れ直す
int score = 0;
score [[1:=]] [[2:50]];
Debug.Log(score);
--- 結果
50
--- 用語
1 代入 | 右の値を、左の変数に入れる記号
2 入れる値 | 前に入っていた `0` は消えて、`50` に置き換わる
:::

:::note info
`int` を書くのは、箱を作る最初の1回だけです。2回目からは `score = 50;` のように、名前だけを書きます。
:::

### まとめ問題

:::quiz
変数の説明として、正しいのはどれですか？
--- 選択肢
- [x] 値を入れておく、名前付きの箱
- [ ] 計算に使う記号
- [ ] 同じ処理をくり返す命令
--- 解説
`int hp = 100;` なら、`hp` という名前の箱に `100` が入っています。
:::

:::quiz
速さ `5.5` を入れる変数の作り方として、正しいのはどれですか？
--- 選択肢
- [ ] `int speed = 5.5;`
- [ ] `string speed = 5.5f;`
- [x] `float speed = 5.5f;`
--- 解説
小数には `float` を使い、数の後ろに `f` を付けます。`int` は整数、`string` は文字列の型なので、エラーになります。
:::

:::quiz
Console に表示されるのはどれですか？
--- コード
int score = 10;
score = 30;
Debug.Log(score);
--- 選択肢
- [ ] `10`
- [x] `30`
- [ ] `40`
--- 解説
`=` は「右の値を左の箱に入れる」という意味です。前の `10` は消えて `30` に置き換わります。足し算にはなりません。
:::

---

## STEP 3：四則演算

:::note point
計算は記号で書きます。掛け算は `*`、割り算は `/`、余りは `%` です。
:::

### 8. 足し算（+）

**数を増やす計算**です。回復やスコアの加算に使います。

:::code HP を回復する
int hp = 50;
hp = hp [[1:+]] 20;
Debug.Log(hp);
--- 結果
70
--- 用語
1 足し算 | 今の `hp`(50)に 20 を足す。その結果を `hp` に入れ直している
:::

### 9. 引き算（-）

**数を減らす計算**です。ダメージや、アイテムの消費に使います。

:::code ダメージを受ける
int hp = 100;
int damage = 30;
hp = hp [[1:-]] damage;
Debug.Log(hp);
--- 結果
70
--- 用語
1 引き算 | 今の `hp`(100)から `damage`(30)を引く
:::

### 10. 掛け算（*）

**何倍かにする計算**です。クリティカルや、スコアの倍率に使います。

:::code クリティカルで2倍にする
int attack = 15;
int damage = attack [[1:*]] 2;
Debug.Log(damage);
--- 結果
30
--- 用語
1 掛け算 | `attack`(15)を2倍にする。`×` ではなく `*` と書く
:::

### 11. 割り算（/）

**数を分ける計算**です。防御でダメージを半分にするときや、HP の割合を出すときに使います。

:::code 整数と小数の割り算
int a = 7 [[1:/]] 2;
float b = 7[[2:f]] / 2;
Debug.Log(a);
Debug.Log(b);
--- 結果
3
3.5
--- 用語
1 割り算 | `÷` ではなく `/` と書く。整数どうしで割ると、**小数点以下は消える**
2 小数の印 | どちらかの数を小数にすると、答えも小数になる
:::

:::note warn
HP の割合を `hp / maxHp` で出すと、どちらも `int` なら答えが `0` になりがちです。`(float)hp / maxHp` のように、片方を小数に変えてから割ります。また、整数を `0` で割るとエラーになります。
:::

### 12. 余り（%）

**割ったときの余りを出す計算**です。「3回に1回」のような、くり返しの判定に使います。

:::code 余りを出す
int count = 7;
int rest = count [[1:%]] 3;
Debug.Log(rest);
--- 結果
1
--- 用語
1 余り | 7 ÷ 3 = 2 余り 1 なので、`1` になる。ちょうど割り切れると `0` になる
:::

### ゲーム制作での使用例

ここまでの計算を組み合わせると、HP・ダメージ・スコアの計算ができます。

:::code HP・ダメージ・スコアの計算
int hp = 100;
int attack = 20;
int defense = 15;
int combo = 3;

int damage = [[1:attack * 2 - defense]];
hp = [[2:hp - damage]];
int score = [[3:100 * combo]];

Debug.Log(damage);
Debug.Log(hp);
Debug.Log(score);
--- 結果
25
75
300
--- 用語
1 ダメージ計算 | 攻撃力の2倍から、防御力を引く。算数と同じで、掛け算が先に計算される
2 HP計算 | 今の HP から、ダメージを引く
3 スコア計算 | 100点に、コンボの数を掛ける
:::

:::more もっと知りたい人へ:短い書き方

同じ変数に計算結果を入れ直すときは、短く書けます。

| 短い書き方 | 同じ意味 | 使用例 |
|---|---|---|
| `hp += 20;` | `hp = hp + 20;` | 回復 |
| `hp -= 30;` | `hp = hp - 30;` | ダメージ |
| `score *= 2;` | `score = score * 2;` | スコア2倍 |
| `count++;` | `count = count + 1;` | 1つ増やす |
:::

### まとめ問題

:::quiz
Console に表示されるのはどれですか？
--- コード
int hp = 40;
hp = hp + 25;
Debug.Log(hp);
--- 選択肢
- [x] `65`
- [ ] `40`
- [ ] `25`
--- 解説
40 + 25 の結果を、`hp` に入れ直しています。
:::

:::quiz
`hp` から `damage` を引いて、`hp` を減らす書き方はどれですか？
--- 選択肢
- [ ] `hp = damage - hp;`
- [ ] `hp - damage;`
- [x] `hp = hp - damage;`
--- 解説
引いた結果を `hp` に入れ直します。`hp - damage;` だけでは、結果の入れ先がないのでエラーになります。
:::

:::quiz
攻撃力 `attack` を3倍にする式はどれですか？
--- 選択肢
- [ ] `attack × 3`
- [x] `attack * 3`
- [ ] `attack % 3`
--- 解説
掛け算の記号は `*` です。`×` はプログラムでは使えません。`%` は余りを出す記号です。
:::

:::quiz
Console に表示されるのはどれですか？
--- コード
int a = 9 / 2;
Debug.Log(a);
--- 選択肢
- [ ] `4.5`
- [ ] `5`
- [x] `4`
--- 解説
整数どうしの割り算では、小数点以下が消えます。四捨五入ではないので、`5` にもなりません。
:::

:::quiz
Console に表示されるのはどれですか？
--- コード
int rest = 10 % 4;
Debug.Log(rest);
--- 選択肢
- [x] `2`
- [ ] `2.5`
- [ ] `0`
--- 解説
10 ÷ 4 = 2 余り 2 です。`%` は余りを出すので、`2` になります。
:::

---

## STEP 4：処理を制御する

:::note point
「もし〜なら」は if と switch、「くり返す」は for と while です。
:::

### 13. 条件分岐（if）

**「もし〜なら」で、することを変える**書き方です。

:::code HP が 0 以下ならゲームオーバー
int hp = 0;

[[1:if]] ([[2:hp <= 0]])
{
    Debug.Log("ゲームオーバー");
}
[[3:else]]
{
    Debug.Log("まだ戦える");
}
--- 結果
ゲームオーバー
--- 用語
1 if | 「もし〜なら」。条件が正しいときだけ、すぐ下の `{ }` の中を実行する
2 条件 | 正しいかどうかを調べる式。ここでは「`hp` が 0 以下」
3 else | 「そうでなければ」。条件が正しくないときに実行する。いらなければ書かなくてよい
:::

条件には、次の記号を使います。

| 記号 | 意味 | 例 |
|---|---|---|
| `==` | 等しい | `hp == 100` |
| `!=` | 等しくない | `hp != 0` |
| `>` / `<` | より大きい / より小さい | `score > 500` |
| `>=` / `<=` | 以上 / 以下 | `hp <= 0` |

:::note warn
「等しい」は `==`(2つ)です。`=`(1つ)は代入なので、間違えやすい所です。
:::

### 14. 条件分岐（switch）

**1つの値を見て、いくつかの中から選ぶ**書き方です。武器の種類やメニューのように、選ぶ物がはっきり決まっているときに向いています。

:::code 武器によって表示を変える
string weapon = "弓";

[[1:switch]] ([[2:weapon]])
{
    [[3:case]] "剣":
        Debug.Log("近くを攻撃");
        [[4:break]];
    case "弓":
        Debug.Log("遠くを攻撃");
        break;
    [[5:default]]:
        Debug.Log("素手で攻撃");
        break;
}
--- 結果
遠くを攻撃
--- 用語
1 switch | 1つの値を見て、合う所へ進む
2 調べる値 | この変数の中身で行き先が決まる
3 case | 「この値のとき」。合った所が実行される
4 break | 「ここで終わり」。switch から抜ける。書き忘れるとエラーになる
5 default | どの case にも合わないときに実行する
:::

### 15. 繰り返し（for）

**決まった回数だけくり返す**書き方です。敵を3体出すときなどに使います。

:::code 敵を3体出す
[[1:for]] ([[2:int i = 0]]; [[3:i < 3]]; [[4:i++]])
{
    Debug.Log("敵 " + i);
}
--- 結果
敵 0
敵 1
敵 2
--- 用語
1 for | `{ }` の中を、決まった回数くり返す
2 はじめ | 数える変数 `i` を作り、0 から始める
3 続ける条件 | `i` が 3 より小さい間だけ続ける
4 1回ごとの変化 | `{ }` の中が終わるたびに、`i` を 1 増やす
:::

プログラムでは、**0 から数える**ことが多いです。上の例は 0・1・2 の3回です。

### 16. 繰り返し（while）

**条件が正しい間、ずっとくり返す**書き方です。何回くり返すか、先に決まっていないときに使います。

:::code 敵を倒すまで攻撃する
int enemyHp = 50;

[[1:while]] ([[2:enemyHp > 0]])
{
    [[3:enemyHp = enemyHp - 20;]]
    Debug.Log("残り " + enemyHp);
}
--- 結果
残り 30
残り 10
残り -10
--- 用語
1 while | 条件が正しい間、`{ }` の中をくり返す
2 続ける条件 | 敵の HP が 0 より大きい間、続ける
3 条件を変える処理 | 毎回 HP を減らす。これがあるので、いつか終わる
:::

:::note warn
条件がずっと正しいままだと、くり返しが終わらず、**Unity が固まります**(無限ループ)。while を書くときは、必ず終わるかを確かめ、再生する前にシーンを保存してください。
:::

### まとめ問題

:::quiz
Console に表示されるのはどれですか？
--- コード
int hp = 30;

if (hp <= 0)
{
    Debug.Log("ゲームオーバー");
}
else
{
    Debug.Log("まだ戦える");
}
--- 選択肢
- [ ] ゲームオーバー
- [x] まだ戦える
- [ ] 何も表示されない
--- 解説
`hp` は 30 なので、「0 以下」の条件は正しくありません。そのため `else` の中が実行されます。
:::

:::quiz
`switch` で、どの `case` にも合わないときに実行されるのはどれですか？
--- 選択肢
- [ ] `break`
- [ ] `while`
- [x] `default`
--- 解説
`default` は「どれにも合わないとき」の行き先です。`break` は switch から抜ける命令です。
:::

:::quiz
最後に表示される数はどれですか？
--- コード
for (int i = 0; i < 4; i++)
{
    Debug.Log(i);
}
--- 選択肢
- [x] `3`
- [ ] `4`
- [ ] `5`
--- 解説
`i` は 0 から始まり、4 より小さい間だけ続きます。表示されるのは 0・1・2・3 です。
:::

:::quiz
敵を何回で倒せるかを数えます。Console に表示されるのはどれですか？
--- コード
int hp = 30;
int count = 0;

while (hp > 0)
{
    hp = hp - 10;
    count = count + 1;
}
Debug.Log(count);
--- 選択肢
- [ ] `2`
- [x] `3`
- [ ] 終わらない(無限ループ)
--- 解説
HP は 30 → 20 → 10 → 0 と減ります。3回で 0 になり、条件が正しくなくなるので終わります。
:::

---

## STEP 5：データをまとめる

:::note point
同じ種類をまとめるのが配列と List、違う種類をまとめるのが構造体とクラスです。
:::

### 17. 配列

**同じ種類のデータを、番号順に並べた物**です。最初に決めた**数は変えられません**。

:::code 3人分のスコア
int[[1:[]]] scores = { [[2:80, 65, 90]] };

Debug.Log(scores[[3:[0]]]);
Debug.Log(scores.[[4:Length]]);
--- 結果
80
3
--- 用語
1 配列の印 | データ型の後ろに `[]` を付けると、「その型をいくつも並べた物」になる
2 要素 | 中に入っている、1つ1つのデータ
3 番号(添え字) | 何番目かを指定する。**0 から始まる**ので、最初の1つは `[0]`
4 Length | 入っている数
:::

:::note warn
3つ入っている配列の番号は 0・1・2 です。`scores[3]` と書くと、「IndexOutOfRangeException」というエラーになります。
:::

### 18. List

**あとから増やしたり減らしたりできる、データの並び**です。アイテムや、画面にいる敵の一覧に向いています。

次のコードは、スクリプトの全体です。

:::code 持ち物を増やす・減らす
[[1:using System.Collections.Generic;]]
using UnityEngine;

public class Player : MonoBehaviour
{
    void Start()
    {
        [[2:List<string>]] items =
            new List<string>();

        items.[[3:Add]]("薬草");
        items.Add("剣");
        items.[[4:Remove]]("薬草");

        Debug.Log(items[0]);
        Debug.Log(items.[[5:Count]]);
    }
}
--- 結果
剣
1
--- 用語
1 using | List を使うための準備。ファイルのいちばん上に書く
2 List | `< >` の中に、入れるデータの型を書く
3 Add | いちばん後ろに追加する
4 Remove | 指定した物を取り除く
5 Count | 入っている数。配列の `Length` と名前が違う
:::

| | 配列 | List |
|---|---|---|
| 数を変えられる? | 変えられない | 変えられる |
| 入っている数 | `Length` | `Count` |
| 向いている物 | 数が決まっている物(曜日、ステージの一覧) | 数が変わる物(持ち物、敵の一覧) |

### 19. 構造体（struct）

**関係のある値を、ひとまとめにする入れ物**です。HP と攻撃力のように、いつも一緒に使う値を1つにまとめられます。

次のコードは、`Start` の中ではなく、スクリプトのいちばん下(`Player` クラスの `}` の後ろ)に書きます。

:::code 強さをまとめる入れ物
public [[1:struct]] [[2:Status]]
{
    [[3:public int hp;]]
    public int attack;
}
--- 用語
1 struct | 「これから構造体を書く」という印
2 構造体の名前 | 大文字で始めるのが決まりごと。`int` などと同じように、データ型として使える
3 フィールド | まとめる値。ここでは HP と攻撃力の2つ
:::

使うときは、次のコードを `Start` の中に書きます。

:::code 強さをコピーして、片方だけ変える
[[1:Status]] player;
player[[2:.]]hp = 100;
player.attack = 20;

Status enemy [[3:= player]];
enemy.hp = 50;

Debug.Log(player.hp);
Debug.Log(enemy.hp);
--- 結果
100
50
--- 用語
1 データ型 | 上で作った `Status` を、変数の型として使う
2 ドット | 「〜の」という意味。`player.hp` は「player の hp」
3 コピー | 代入すると、中身が**丸ごとコピー**される。`enemy` を変えても、`player` は変わらない
:::

:::note info
Unity で位置を表す `Vector3` や、色を表す `Color` も構造体です。
:::

### 20. クラス

**関係のあるデータと処理をまとめた「設計図」**です。構造体と同じように値をまとめられ、敵やプレイヤーのような「物」を作るときによく使います。

次のコードは、`Start` の中ではなく、スクリプトのいちばん下(`Player` クラスの `}` の後ろ)に書きます。

:::code 敵の設計図
public [[1:class]] [[2:Enemy]]
{
    [[3:public string name;]]
    public int hp;
}
--- 用語
1 class | 「これから設計図を書く」という印
2 クラス名 | 設計図の名前。大文字で始めるのが決まりごと
3 フィールド | クラスの中に作る変数。この敵が持つデータになる
:::

設計図を書いただけでは、まだ敵はいません。次の「インスタンス」で実際に作ります。

### 21. インスタンス

**クラス(設計図)から作った、実際の物**です。1つの設計図から、いくつでも作れます。

20 の `Enemy` クラスを書いたうえで、次のコードを `Start` の中に書きます。

:::code 設計図から敵を2体作る
Enemy [[1:slime]] = [[2:new]] Enemy();
slime[[3:.]]name = "スライム";
slime.hp = 30;

Enemy dragon = new Enemy();
dragon.name = "ドラゴン";
dragon.hp = 500;

Debug.Log(slime.hp);
Debug.Log(dragon.hp);
--- 結果
30
500
--- 用語
1 インスタンス | `Enemy` の設計図から作った1体目。`dragon` は別の1体なので、HP も別々に持つ
2 new | 設計図から、新しい物を作る
3 ドット | 「〜の」という意味。`slime.name` は「slime の name」
:::

:::note warn
STEP 7 で出てくる `MonoBehaviour` が付いたクラスは、`new` では作りません。物に付けると、Unity がインスタンスを作ってくれます。
:::

**構造体とクラスの違い**

| | 構造体（struct） | クラス（class） |
|---|---|---|
| 別の変数に代入すると | 中身がコピーされ、別々の物になる | コピーされず、**同じ物**を指す |
| 向いている物 | 位置・色・強さなど、小さな値のまとまり | 敵・プレイヤーなど、動きのある物 |

迷ったら、まずは**クラス**を使えば大丈夫です。

### まとめ問題

:::quiz
Console に表示されるのはどれですか？
--- コード
int[] scores = { 70, 85, 90 };
Debug.Log(scores[1]);
--- 選択肢
- [ ] `70`
- [x] `85`
- [ ] `90`
--- 解説
配列の番号は 0 から始まります。`[0]` が 70、`[1]` が 85 です。
:::

:::quiz
List の `items` に「盾」を追加する書き方はどれですか？
--- 選択肢
- [ ] `items.Count("盾");`
- [ ] `items.Remove("盾");`
- [x] `items.Add("盾");`
--- 解説
`Add` はいちばん後ろに追加します。`Remove` は取り除く命令、`Count` は入っている数です。
:::

:::quiz
19 の `Status` を使います。Console に表示されるのはどれですか？
--- コード
Status a;
a.hp = 100;
a.attack = 20;

Status b = a;
b.hp = 10;
Debug.Log(a.hp);
--- 選択肢
- [ ] `10`
- [x] `100`
- [ ] `110`
--- 解説
構造体は、代入すると中身がコピーされます。`b` の HP を変えても、`a` は 100 のままです。
:::

:::quiz
クラスをたとえると、どれが近いですか？
--- 選択肢
- [x] 設計図
- [ ] 設計図から作った物
- [ ] 番号順に並べた箱
--- 解説
クラスは設計図です。設計図から作った物はインスタンス、番号順に並べた箱は配列のたとえです。
:::

:::quiz
`Enemy` クラスから、インスタンスを作る書き方はどれですか？
--- 選択肢
- [ ] `Enemy slime = Enemy;`
- [x] `Enemy slime = new Enemy();`
- [ ] `class slime = Enemy();`
--- 解説
`new` を使うと、設計図から新しい物を作れます。
:::

---

## STEP 6：処理をまとめる

:::note point
メソッドは「名前を付けた処理」、引数は「渡す物」、戻り値は「返ってくる物」です。
:::

STEP 6 のコードは、スクリプトのクラスの `{ }` の中に書きます。`Start` がすでにあるときは、書き足さずに置き換えます(同じ名前のメソッドを2つ書くとエラーになります)。

### 22. メソッド

**いくつかの処理をまとめて、名前を付けた物**です。同じ処理を何度も書かずに、名前を書くだけで使えます。

:::code ジャンプの処理をまとめる
void Start()
{
    [[1:Jump();]]
    Jump();
}

void [[2:Jump]]()
{
    [[3:Debug.Log("ジャンプ!");]]
}
--- 結果
ジャンプ!
ジャンプ!
--- 用語
1 呼び出し | 名前と `()` を書くと、そのメソッドが実行される。2回書いたので、2回実行される
2 メソッド名 | 処理に付けた名前。何をするかが分かる動詞にする
3 処理の中身 | 呼び出されたときに実行される
:::

### 23. 引数

**メソッドに渡す値**です。「ひきすう」と読みます。渡す値を変えると、同じメソッドで違う結果にできます。

:::code 受けるダメージの量を渡す
int hp = 100;

void Start()
{
    TakeDamage([[1:10]]);
    TakeDamage(30);
}

void TakeDamage([[2:int damage]])
{
    hp = hp - [[3:damage]];
    Debug.Log(hp);
}
--- 結果
90
60
--- 用語
1 渡す値(実引数) | メソッドを呼ぶときに、`( )` の中に書く
2 受け取る変数(仮引数) | 渡された値が入る箱。データ型と名前を書く
3 引数を使う | 1回目は `10`、2回目は `30` が入っている
:::

2つ以上渡すときは、`Attack(10, 2)` のように `,` で区切ります。

### 24. 戻り値

**メソッドが返してくる結果**です。計算をまかせて、答えを受け取るときに使います。

:::code ダメージを計算して返す
void Start()
{
    int damage = [[1:CalcDamage(20, 5)]];
    Debug.Log(damage);
}

[[2:int]] CalcDamage(int attack, int defense)
{
    [[3:return]] attack - defense;
}
--- 結果
15
--- 用語
1 戻り値を受け取る | 呼び出した所が、返ってきた値(15)に置き換わる
2 戻り値の型 | 何を返すかを、メソッド名の前に書く。返す物がないときは `void` と書く
3 return | 値を返して、メソッドを終わる
:::

### 25. アクセス修飾子

**ほかのクラスから使えるかどうかを決める印**です。大事なデータを、うっかり変えられないようにします。

:::code 公開する物と、隠す物
[[1:public]] int score = 0;
[[2:private]] int hp = 100;
[[3:[SerializeField]]]
private float speed = 5f;

public void Heal()
{
    hp = hp + 10;
}
--- 用語
1 public | ほかのクラスからも使える。変数は Inspector ウィンドウにも表示される
2 private | このクラスの中だけで使える。何も書かないと private になる
3 SerializeField | private のまま、Inspector には表示する。数値を画面で調整したいときに使う
:::

:::note info
迷ったら `private` にします。Inspector で数値を変えたいときは `[SerializeField] private`、ほかのスクリプトから呼びたいメソッドは `public` にします。
:::

### まとめ問題

:::quiz
`Jump` メソッドを呼び出す書き方はどれですか？
--- 選択肢
- [ ] `Jump;`
- [ ] `void Jump`
- [x] `Jump();`
--- 解説
名前の後ろに `()` を付けると呼び出せます。`void` は、メソッドを作るときに書きます。
:::

:::quiz
Console に表示されるのはどれですか？
--- コード
int hp = 100;

void Start()
{
    TakeDamage(20);
}

void TakeDamage(int damage)
{
    hp = hp - damage;
    Debug.Log(damage);
}
--- 選択肢
- [x] `20`
- [ ] `100`
- [ ] `80`
--- 解説
呼び出すときに渡した `20` が、引数の `damage` に入ります。表示しているのは `hp` ではなく `damage` です。
:::

:::quiz
Console に表示されるのはどれですか？
--- コード
void Start()
{
    Debug.Log(Add(3, 4));
}

int Add(int a, int b)
{
    return a + b;
}
--- 選択肢
- [ ] `34`
- [x] `7`
- [ ] `0`
--- 解説
`Add` は 3 + 4 の結果を `return` で返します。`Add(3, 4)` の所が `7` に置き換わります。
:::

:::quiz
ほかのクラスからは使えないまま、Inspector で数値を調整したいときの書き方はどれですか？
--- 選択肢
- [ ] `public float speed;`
- [x] `[SerializeField] private float speed;`
- [ ] `private float speed;`
--- 解説
`public` は、ほかのクラスからも変えられます。`private` だけだと、Inspector に表示されません。
:::

---

## STEP 7：Unityで使うC\#

:::note point
ゲームの物は GameObject、その機能は Component です。自分で書いたスクリプトも Component の1つです。
:::

STEP 7 のコードは、どれもスクリプトの全体です。クラス名は、自分のファイル名に合わせてください。

### 26. MonoBehaviour

**スクリプトを、Unity の物に付けて動かせるようにする土台**です。「モノビヘイビア」と読みます。

:::code Unity で動くスクリプトの形
using [[1:UnityEngine]];

public class Player [[2:: MonoBehaviour]]
{
    void [[3:Start]]()
    {
        Debug.Log("ゲーム開始");
    }
}
--- 結果
ゲーム開始
--- 用語
1 UnityEngine | Unity の機能を使うための準備
2 MonoBehaviour を受け継ぐ | `:` は「〜の機能を受け継ぐ」という意味(継承)。これがあると、物に付けられる
3 Unity が呼ぶメソッド | `Start` などの決まった名前のメソッドを、Unity が自動で呼んでくれる
:::

### 27. StartとUpdate

**Start は最初に1回だけ、Update は毎フレーム実行されます。** フレームは、画面を描き直す1回分のことです。1秒に60回なら、Update も1秒に60回実行されます。

:::code 最初の1回と、毎フレーム
using UnityEngine;

public class Timer : MonoBehaviour
{
    float time;

    void [[1:Start]]()
    {
        time = 0f;
    }

    void [[2:Update]]()
    {
        time = time + [[3:Time.deltaTime]];
    }
}
--- 用語
1 Start | 最初に1回だけ。HP を満タンにするなどの準備を書く
2 Update | 毎フレーム。移動や時間の計測など、ずっと続く処理を書く
3 Time.deltaTime | 前のフレームからたった時間(秒)。足していくと、経過した時間になる
:::

### 28. GameObject

**ゲームの中に置く「物」**です。プレイヤー、敵、カメラ、ライトなど、Hierarchy ウィンドウに並んでいる物はすべて GameObject です。

:::code 自分の名前を表示して、消える
using UnityEngine;

public class Item : MonoBehaviour
{
    void Start()
    {
        Debug.Log([[1:gameObject]].[[2:name]]);
        gameObject.[[3:SetActive(false)]];
    }
}
--- 用語
1 gameObject | このスクリプトが付いている物。**小文字**で始まる
2 name | Hierarchy に表示されている名前
3 SetActive | `false` で消し、`true` で表示する
:::

:::note info
大文字の `GameObject` は「物」という種類(クラス)の名前、小文字の `gameObject` は「このスクリプトが付いている物」です。
:::

### 29. Component

**GameObject に付ける「機能」**です。GameObject は、付けた Component によって役割が決まります。

| Component | できること |
|---|---|
| Transform | 位置・向き・大きさを決める |
| Mesh Renderer | 形を画面に表示する |
| Box Collider | 箱の形の当たり判定を付ける |
| Rigidbody | 重力で落ちたり、ぶつかって動いたりする |
| 自分で書いたスクリプト | 自分で決めた動きをする |

ふだんは Inspector ウィンドウの **Add Component** ボタンで付けます。C# で付けることもできます。

:::code C# で Component を付ける
using UnityEngine;

public class [[1:Ball]] : MonoBehaviour
{
    void Start()
    {
        gameObject
            .[[2:AddComponent]]<[[3:Rigidbody]]>();
    }
}
--- 用語
1 自分で書いた Component | スクリプトも、物に付ける Component の1つ
2 AddComponent | この物に Component を付ける
3 Component の種類 | `< >` の中に書く。Rigidbody を付けると、物が重力で落ちるようになる
:::

### 30. Transform

**位置・向き・大きさを持つ Component** です。すべての GameObject に、最初から付いています。

:::code 右へ動かし続ける
using UnityEngine;

public class Mover : MonoBehaviour
{
    [SerializeField]
    private float speed = 3f;

    void Start()
    {
        [[1:transform]].[[2:position]] =
            new [[3:Vector3]](0f, 1f, 0f);
    }

    void Update()
    {
        float x = speed * Time.deltaTime;
        transform.[[4:Translate]](x, 0f, 0f);
    }
}
--- 用語
1 transform | この物の Transform。小文字で始まる
2 position | 位置
3 Vector3 | x(左右)・y(上下)・z(奥行き)の3つの数をまとめた型
4 Translate | 今の位置から、指定した分だけ動かす
:::

:::note info
速さに `Time.deltaTime` を掛けると、「1秒に進む距離」になります。掛けないと、性能のよい PC ほど速く動いてしまいます。
:::

| 書き方 | 意味 |
|---|---|
| `transform.position` | 位置 |
| `transform.rotation` | 向き |
| `transform.localScale` | 大きさ |

#### localとは？

**「親から見て」という意味**です。Hierarchy で、物を別の物の中に入れると、外側が**親**、内側が**子**になります。

![親から見た位置と、世界の原点から見た位置](images/transform_local.svg)

| 書き方 | どこから見た位置? | 図の子の値 |
|---|---|---|
| `transform.position` | 世界の原点から(ワールド) | 12 |
| `transform.localPosition` | 親から(ローカル) | 2 |

親が動くと、子もいっしょに動きます。このとき、子の `position` は変わりますが、`localPosition` は変わりません。

次のコードを試すときは、空の GameObject の中に Cube を入れ、**Cube(子)** にスクリプトを付けます。

:::code 親から見て、右に2の所に置く
using UnityEngine;

public class Child : MonoBehaviour
{
    void Start()
    {
        [[1:transform.parent]].position =
            new Vector3(10f, 0f, 0f);
        transform.[[2:localPosition]] =
            new Vector3(2f, 0f, 0f);

        Debug.Log(transform.localPosition.x);
        Debug.Log(transform.[[3:position]].x);
    }
}
--- 結果
2
12
--- 用語
1 parent | 親の Transform。ここでは、親を 10 の所に置いている
2 localPosition | 親から見た位置。親から右に 2 の所に置く
3 position | 世界の原点から見た位置。10 + 2 で 12 になる
:::

:::note info
Inspector の Transform に出ている数値は、**local の値**です。親がいない物は、`position` と `localPosition` が同じになります。
:::

:::more もっと知りたい人へ:向きと大きさの local

向きと大きさにも、親から見た値があります。

| | 世界から見た値 | 親から見た値 |
|---|---|---|
| 位置 | `position` | `localPosition` |
| 向き | `rotation` | `localRotation` |
| 大きさ | `lossyScale`(見るだけで、変えられない) | `localScale` |

大きさを変えるときは `localScale` を使います。親の大きさを2倍にすると、子も2倍に見えます。

位置が「10 + 2」のような足し算になるのは、親の向きと大きさが初期値のときです。親を回したり大きくしたりすると、子の位置もそれに合わせて変わります。
:::

### 31. GetComponent

**物に付いている Component を取ってくる命令**です。取ってきた Component は、変数に入れて使います。

このコードを試すときは、先に Add Component で **Rigidbody** を付けておきます。

:::code Rigidbody を取ってきて、上に飛ばす
using UnityEngine;

public class Jumper : MonoBehaviour
{
    private [[1:Rigidbody rb]];

    void Start()
    {
        rb = [[2:GetComponent]]<[[3:Rigidbody]]>();
        rb.[[4:AddForce]](
            Vector3.up * 5f,
            ForceMode.Impulse);
    }
}
--- 用語
1 入れておく変数 | 取ってきた Rigidbody を入れる箱
2 GetComponent | この物に付いている Component を探して、取ってくる
3 取ってくる種類 | `< >` の中に、ほしい Component の名前を書く
4 取ってきた物を使う | Rigidbody の機能で、上向きの力を加える
:::

:::note warn
その Component が付いていないと、何も取れません。空のまま使うと、「MissingComponentException」や「NullReferenceException」というエラーになります。まず Inspector で、Component が付いているかを確かめてください。
:::

:::note info
`GetComponent` は `Start` で1回だけ呼び、変数に入れて使い回します。`Update` で毎回呼ぶと、むだな処理が増えます。
:::

### まとめ問題

:::quiz
クラス名の後ろに `: MonoBehaviour` と書くと、何ができるようになりますか？
--- 選択肢
- [x] スクリプトを物に付けられる
- [ ] 計算が速くなる
- [ ] エラーが自動で直る
--- 解説
MonoBehaviour の機能を受け継ぐと、スクリプトを物に付けて動かせます。`Start` や `Update` も、Unity が自動で呼んでくれます。
:::

:::quiz
移動のように、毎フレーム続ける処理はどこに書きますか？
--- 選択肢
- [ ] `Start`
- [ ] `using`
- [x] `Update`
--- 解説
`Update` は毎フレーム実行されます。`Start` は最初の1回だけなので、準備に使います。
:::

:::quiz
このスクリプトが付いている物を消す(非表示にする)書き方はどれですか？
--- 選択肢
- [ ] `gameObject.SetActive(true);`
- [x] `gameObject.SetActive(false);`
- [ ] `gameObject.name;`
--- 解説
`false` で消し、`true` で表示します。`name` は物の名前です。
:::

:::quiz
物が重力で落ちるようにする Component はどれですか？
--- 選択肢
- [x] Rigidbody
- [ ] Transform
- [ ] Mesh Renderer
--- 解説
Rigidbody を付けると、重力で落ちたり、ぶつかって動いたりします。Transform は位置・向き・大きさ、Mesh Renderer は表示を担当します。
:::

:::quiz
物の位置を表すのはどれですか？
--- 選択肢
- [ ] `transform.rotation`
- [ ] `transform.localScale`
- [x] `transform.position`
--- 解説
`position` が位置、`rotation` が向き、`localScale` が大きさです。
:::

:::quiz
物に付いている Rigidbody を取ってくる書き方はどれですか？
--- 選択肢
- [ ] `AddComponent<Rigidbody>()`
- [x] `GetComponent<Rigidbody>()`
- [ ] `SetActive(Rigidbody)`
--- 解説
`GetComponent` は、付いている Component を取ってきます。`AddComponent` は、新しく付ける命令です。
:::
