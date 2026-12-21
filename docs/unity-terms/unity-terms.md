# 【C#基礎が理解できた人向け】Unityの基礎用語

## 目次

1. Unity Editor
2. Scene
3. GameObject
4. Component
5. Transform
6. Inspector
7. Hierarchy
8. Scene View / Game View
9. Prefab
10. Rigidbody
11. Collider
12. Material
13. Asset
14. Script

Unity でよく使う言葉を、**実際の画面**を見ながら覚えるページです。画面の**番号と色**は、すぐ下の説明と対応しています。

:::note info
画面は Unity 6.3(英語表示)です。ほかのバージョンでは、見た目や名前が少し違うことがあります。C# がはじめての人は、先に [Unity用のC#基礎](../unity-csharp/) を読んでください。
:::

---

## 1. Unity Editor

:::note point
Unity Editor は、ゲームを作るための作業画面です。
:::

画面は、役割の違う**ウィンドウ**に分かれています。まずは、この5つの場所を覚えます。

:::shot images/editor.png Unity Editor の全体の画面
1 Hierarchy @ 6,46,228,428 | 今の Scene に置いてある物の一覧
2 Scene / Game @ 240,46,710,428 | 物を置く画面と、遊ぶ人に見える画面。タブで切り替える
3 Inspector @ 957,46,288,722 | 選んでいる物の、くわしい設定
4 Project @ 6,478,944,290 | ゲームに使う素材(ファイル)の一覧
5 再生ボタン @ 682,8,128,29,L | 左から、再生・一時停止・1コマ進める
:::

:::note warn
再生中に Inspector などで変えた値は、**再生を止めると元に戻ります**。設定を変えるときは、再生が止まっているかを確かめてください。
:::

---

## 2. Scene

:::note point
Scene は、ゲームの「場面」です。
:::

タイトル画面、ステージ1、ゲームオーバー画面のように、**場面ごとに Scene を分けて**作ります。Scene はファイルとして保存されます。

:::shot images/scene_asset.png Project ウィンドウにある Scene のファイル
1 Scene のファイル @ 16,34,90,106 | ダブルクリックすると、その Scene が開く
:::

Scene に物を置いたら、**Ctrl + S**(Mac は Command + S)で保存します。保存していないと、Hierarchy の Scene 名に `*` が付きます。

---

## 3. GameObject

:::note point
GameObject は、Scene に置く「物」です。
:::

プレイヤーや敵だけでなく、カメラやライトも GameObject です。

:::shot images/scene_view.png Scene に置いた GameObject
1 選んでいる物 @ 262,200,66,62 | オレンジ色の線で囲まれる
2 敵 @ 408,214,114,112 | 3つの球も、それぞれ1つの GameObject
3 ライト @ 338,128,42,40 | 形は無いが、これも GameObject。まわりを明るくする
:::

**作り方:** Hierarchy の何もない所を右クリック → 3D Object → Cube などを選びます。

---

## 4. Component

:::note point
Component は、GameObject に付ける「機能」です。
:::

GameObject は、付いている Component によって、できることが決まります。下は、Player に付いている Component です。

:::shot images/component.png Player に付いている Component の一覧
1 Transform @ 4,108,467,112 | 位置・向き・大きさ。すべての物に付いている
2 見た目 @ 24,226,447,24,L | Mesh Filter は形。2つ下の Mesh Renderer が、その形を画面に表示する
3 Rigidbody @ 24,311,447,24,L | 重力で落ちるようになる(10章)
4 自分で書いた Script @ 24,339,447,24,L | スクリプトも Component の1つ(14章)
5 Add Component @ 94,459,287,30,L | 押すと、新しい Component を追加できる
:::

:::note info
名前の左のチェックを外すと、その Component だけを止められます。消さずに試したいときに便利です。
:::

---

## 5. Transform

:::note point
Transform は、位置・向き・大きさを決める Component です。
:::

:::shot images/transform.png Inspector の Transform
1 Position @ 16,34,455,24,L | 位置。X は左右、Y は上下、Z は奥行き
2 Rotation @ 16,59,455,24,L | 向き。0〜360 の角度で決める
3 Scale @ 16,84,455,24,L | 大きさ。`1` が元の大きさで、`2` なら2倍
:::

Scene View では、物に付いた**矢印**を引っぱって動かせます。

:::shot images/transform_scene.png 物に付いた3色の矢印
1 Y(緑) @ 82,14,26,96 | 上下に動かす
2 X(赤) @ 128,140,92,26,R | 左右に動かす
3 Z(青) @ 124,98,32,26,R | 奥と手前に動かす
:::

---

## 6. Inspector

:::note point
Inspector は、選んだ物の中身を見て、変える場所です。
:::

:::shot images/inspector.png Player を選んだときの Inspector
1 表示のチェック @ 54,46,22,22,L | 外すと、その物がゲームから消える(非表示になる)
2 名前 @ 80,44,280,24,R | GameObject の名前。ここで変えられる
3 Tag @ 46,73,200,25,L | 「敵」「アイテム」などの目印を付ける
4 Component @ 4,108,453,358 | 付いている機能と、その設定が並ぶ
:::

:::note info
何も選んでいないと、Inspector は空になります。「設定が見えない」ときは、Hierarchy で物を選んでください。
:::

---

## 7. Hierarchy

:::note point
Hierarchy は、今の Scene にある物の一覧です。
:::

:::shot images/hierarchy.png Hierarchy ウィンドウ
1 Scene の名前 @ 42,56,186,20,L | 今開いている Scene
2 親 @ 58,137,82,18,L | ほかの物をまとめている物。▼ で開け閉めできる
3 子 @ 90,157,90,38,L | 親の中に入っている物。親を動かすと、いっしょに動く
4 選んでいる物 @ 72,197,152,18,L | 青くなる。その中身が Inspector に出る
5 Prefab から作った物 @ 72,217,160,58,L | 名前とアイコンが青くなる(9章)
:::

物を別の物の上にドラッグすると、**親と子**になります。

---

## 8. Scene View / Game View

:::note point
Scene View は「作る人の画面」、Game View は「遊ぶ人の画面」です。
:::

どちらも同じ Scene を映しています。違うのは、**どこから見ているか**です。

:::shot images/scene_view.png Scene View の画面
1 Scene タブ @ 6,4,88,24,R | 押すと Scene View になる
2 道具 @ 6,68,52,214 | 上から、見る場所を動かす・移動・回転・大きさなど
3 向きの目印 @ 612,82,86,86 | 今どちらを向いて見ているかを表す
:::

:::shot images/game_view.png Game View の画面
1 Game タブ @ 100,4,90,24,R | 押すと Game View になる。再生すると、自動で切り替わる
2 カメラに映ったもの @ 6,60,706,364 | Main Camera から見た、実際のゲームの画面
:::

| | Scene View | Game View |
|---|---|---|
| だれの画面? | 作る人 | 遊ぶ人 |
| 見る場所 | 自由に動かせる | カメラが映す所 |
| 物を動かせる? | 矢印で動かせる | 動かせない |

**Scene View の見かた(マウス)**

| 操作 | 動き |
|---|---|
| 右ボタンを押しながら動かす | 見る向きを変える |
| ホイールを回す | 近づく・離れる |
| ホイールを押しながら動かす | 上下左右にずらす |
| 物を選んで `F` キー | その物を画面の真ん中に映す |

---

## 9. Prefab

:::note point
Prefab は、GameObject の「ひな形」です。
:::

同じ敵をたくさん出したいときに使います。1つ作って Prefab にすれば、**同じ物をいくつでも置けます**。

:::shot images/prefab.png Project ウィンドウにある Prefab
1 Prefab @ 16,34,84,106 | 青い箱のアイコン。Scene にドラッグすると、同じ物が置かれる
:::

**作り方:** Hierarchy の物を、Project ウィンドウにドラッグします。

Prefab を変えると、そこから作った物が**まとめて変わります**。敵が 100 体いても、直すのは1か所だけです。

:::note info
C# のクラスとインスタンスに似ています。Prefab が「設計図」、Scene に置いた物が「設計図から作った物」です。
:::

---

## 10. Rigidbody

:::note point
Rigidbody は、物に「重力や力で動くしくみ」を付ける Component です。
:::

付けて再生すると、物が下に落ちたり、ぶつかって動いたりするようになります。

:::shot images/rigidbody.png Inspector の Rigidbody
1 Mass @ 16,33,440,24,L | 重さ。重い物ほど、押されても動きにくい
2 Linear Damping @ 16,58,440,24,L | 動きにくさ。大きくすると、早く止まる
3 Use Gravity @ 16,158,440,24,L | チェックがあると、重力で落ちる
4 Is Kinematic @ 16,183,440,24,L | チェックすると、重力や力では動かなくなる。動く床などに使う
:::

:::note warn
Rigidbody を付けただけでは、床をすり抜けて落ちます。止まるには、**自分と床の両方に Collider** が必要です(次の章)。
:::

:::more もっと知りたい人へ:スクリプトで動かすとき

Rigidbody を付けた物は、`transform` ではなく、`AddForce` などの **Rigidbody の機能で動かす**のが基本です。`transform` で無理に動かすと、壁にめり込んだり、すり抜けたりすることがあります。

`Linear Damping` は、Unity 2022 までは `Drag` という名前です。
:::

---

## 11. Collider

:::note point
Collider は、物の「当たり判定」を決める Component です。
:::

当たり判定は、Scene View で物を選ぶと、**緑色の線**で見えます。ゲームの画面には出ません。

:::shot images/collider_scene.png 緑色の線で表示された当たり判定
1 当たり判定 @ 208,138,274,256 | 緑の線の箱が、ぶつかる範囲。見やすいように、物より少し大きくしてある
:::

:::shot images/collider.png Inspector の Box Collider
1 Is Trigger @ 16,66,440,24,L | チェックすると、ぶつからずに通り抜ける。「触れたこと」だけが分かる
2 Center @ 16,141,440,24,L | 当たり判定の中心の位置
3 Size @ 16,166,440,24,L | 当たり判定の大きさ
:::

| 種類 | 形 | 使う物の例 |
|---|---|---|
| Box Collider | 箱 | 壁、床、木箱 |
| Sphere Collider | 球 | ボール、アイテム |
| Capsule Collider | カプセル | 人の形のキャラクター |

:::note info
**Is Trigger の使い分け:** 壁や床はチェックなし(ぶつかる)、コインやゴールはチェックあり(通り抜けて、触れたことが分かる)にします。スクリプトで当たったことを知るには、どちらかの物に Rigidbody も必要です。
:::

---

## 12. Material

:::note point
Material は、物の「色や質感」を決める素材です。
:::

:::shot images/materials.png Project ウィンドウにある Material
1 Material @ 16,34,382,106 | 球の絵で、色と質感が分かる。物にドラッグすると、その色になる
:::

:::shot images/material.png Material を選んだときの Inspector
1 Base Map @ 42,306,412,24,L | 色。右の色の部分を押すと変えられる。左の四角には、画像を入れられる
2 Metallic Map @ 42,334,412,24,L | 金属らしさ。右にするほど、金属のように見える
3 Smoothness @ 78,360,376,24,L | なめらかさ。右にするほど、ツルツルに見える
:::

**作り方:** Project ウィンドウの何もない所を右クリック → Create → Material を選びます。

:::note warn
1つの Material を何個もの物に使っていると、色を変えたときに**全部の色が変わります**。1つだけ変えたいときは、Material を別に作ります。
:::

---

## 13. Asset

:::note point
Asset は、ゲームに使う「素材のファイル」です。
:::

画像、音、Scene、Prefab、Material、Script は、すべて Asset です。Project ウィンドウの **Assets** フォルダに入っています。

:::shot images/project.png Project ウィンドウの Assets フォルダ
1 Assets フォルダ @ 4,94,238,160 | 自分のゲームの素材を入れる場所
2 フォルダの中身 @ 264,84,672,184 | 種類ごとにフォルダを分けると、探しやすい
:::

**作り方:** 左上の **+** ボタンか、右クリック → Create から作ります。

画像や音のファイルは、Windows のフォルダなどから Project ウィンドウに**ドラッグすると追加**できます。

:::note warn
Asset の移動や名前の変更は、**Unity の中で**行います。Windows のフォルダで直接行うと、使っていた物とのつながりが切れることがあります。
:::

| | Hierarchy | Project |
|---|---|---|
| 並んでいる物 | 今の Scene に置いた物 | 素材のファイル |
| たとえると | 舞台に出ている物 | 道具箱の中の物 |

---

## 14. Script

:::note point
Script は、物の動きを C# で書いたファイルです。
:::

Script も Asset の1つです。**物に付けると Component になり**、動くようになります。

:::shot images/script_asset.png Project ウィンドウにある Script
1 Script @ 24,38,74,102 | `#` のアイコン。ダブルクリックすると、コードを書く画面が開く
:::

付けると、Inspector に次のように出ます。

:::shot images/script.png Inspector に表示された Player スクリプト
1 スクリプト名 @ 24,2,432,24,L | Player という Component になっている
2 Speed @ 16,57,440,24,L | コードの中の変数。ここで数値を変えられる
:::

:::code Player.cs(上の画面のスクリプト)
using UnityEngine;

public class [[1:Player]] : MonoBehaviour
{
    [SerializeField]
    private float [[2:speed]] = 3f;

    void Update()
    {
        float x = speed * Time.deltaTime;
        transform.Translate(x, 0f, 0f);
    }
}
--- 用語
1 クラス名 | Inspector に `Player (Script)` と表示される
2 変数 | Inspector に `Speed` と表示される。`[SerializeField]` を付けたので、画面で変えられる
:::

**付け方:** Project ウィンドウの Script を、Hierarchy の物にドラッグします。

:::note warn
Inspector で変えた数値は、コードの数値(`3f`)より**優先されます**。コードを直しても変わらないときは、Inspector の値を確かめてください。
:::

作り方や書き方は、[Unity用のC#基礎](../unity-csharp/) の STEP 1 と STEP 7 で説明しています。
