---
sidebar_position: 1
title: "接続"
---

本ページでは「接続」タブの4つのパネル、**状態**、**一般キャリブレーション**、**PC**、**VR** について説明します。3列目はモーションキャプチャモードに応じて `PC` または `SteamVR` と表示されます。

**このページの使い方：** 各パネルの**機能一覧**をクリックすると対応する説明を確認できます。パネル末尾の「すべて展開」をクリックして一度にすべて見ることもできます。各パネル右上の `↻` はこのパネルのパラメータをデフォルトに戻すためのもので、`?` は現在のパネルに対応するヘルプドキュメントを開くためのものです。パネル図内のボタンはデバイスの状態によって変化します。実際の表示はソフトウェアに従ってください。

:::info 対象バージョン
このページは **Rebocap V02 Beta03.4.1**（2026-12）に対応しています。V01 以前のバージョンと異なる点は、該当するスイッチの箇所で個別に説明します。
:::

| パネル | 用途 |
| :--- | :--- |
| 状態 | レシーバーの接続、接続状態の確認、モーションキャプチャモードの切り替え |
| 一般キャリブレーション | 動作キャリブレーション、およびキャリブレーション時の重要なパラメータ |
| PC | 一般的な PC モーションキャプチャのパラメータと制御 |
| VR | SteamVR モーションキャプチャのパラメータと制御 |

<a id="status"></a>

## 状態パネル

<p class="rb-grid-lead">8 個のコントロール · 機能一覧から対応する説明を確認</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="状態パネル図">
<div class="rb-ui-head">
<span class="rb-ui-title">状態</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="ヘルプドキュメントを開く">?</span></span>
</div>
<div class="rb-ui-status"><span class="rb-ui-pill">接続済み</span></div>
<div class="rb-ui-btn rb-ui-btn-disabled">接続</div>
<div class="rb-ui-btn">電源オフ</div>
<div class="rb-ui-sub">モーションキャプチャモード</div>
<div class="rb-ui-seg"><span>PC</span><span class="is-on">VR</span></div>
<div class="rb-ui-row"><span>ログウィンドウ</span><span class="rb-ui-row-end"><span class="rb-ui-trash" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg></span><span class="rb-ui-switch"><input id="rbui-st-log" type="checkbox" disabled aria-label="ログウィンドウ"><label class="rb-ui-switch-ui" for="rbui-st-log"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>詳細設定</span><span class="rb-ui-switch"><input id="rbui-st-adv" type="checkbox" checked disabled aria-label="詳細設定"><label class="rb-ui-switch-ui" for="rbui-st-adv"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-btn">設定を読み込む</div>
<div class="rb-ui-btn">設定をエクスポート</div>
<div class="rb-ui-btn">デフォルトに戻す</div>
<div class="rb-ui-help">ヘルプドキュメント</div>
</div>
<p class="rb-ui-hint">図：インターフェースの状態はソフトウェアに従ってください。</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#st_state">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">状態表示</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>緑 = 接続済み</span>
  </span>
</a>
<a class="rb-feature" href="#st_connect">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 7V3M15 7V3"></path><path d="M7 7h10v4a5 5 0 0 1-10 0z"></path><path d="M12 16v4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">接続ボタン</span>
    <span class="rb-feature-state">グレー / ホワイトの2状態</span>
  </span>
</a>
<a class="rb-feature" href="#st_power">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"></path><path d="M6.5 6.5a8 8 0 1 0 11 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">電源オフボタン</span>
    <span class="rb-feature-state">すべて電源オフ</span>
  </span>
</a>
<a class="rb-feature" href="#st_mode">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="7" width="8" height="10" rx="2"></rect><rect x="13" y="7" width="8" height="10" rx="2"></rect></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">モーションキャプチャモード</span>
    <span class="rb-feature-state">VR に接続できない場合は自動で PC に戻る</span>
  </span>
</a>
<a class="rb-feature" href="#st_log">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">ログウィンドウ</span>
    <span class="rb-feature-state">デフォルトはオフ</span>
  </span>
</a>
<a class="rb-feature" href="#st_help">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-.9.7-1.7 1.2-1.7 2.4"></path><circle cx="12" cy="17" r=".8"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">ヘルプドキュメント</span>
    <span class="rb-feature-state">すべてのパネルにあり</span>
  </span>
</a>
<a class="rb-feature" href="#st_advanced">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="15" cy="7" r="2"></circle><circle cx="10" cy="17" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">詳細設定</span>
    <span class="rb-feature-state">詳細機能への入口</span>
  </span>
</a>
<a class="rb-feature" href="#st_config">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16v12H4z"></path><path d="M4 7l3-3h10l3 3"></path><path d="M9 12h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">読み込み / エクスポート / デフォルトに戻す</span>
    <span class="rb-feature-state">詳細操作</span>
  </span>
</a>
</div>
</div>

### 1. 状態表示 {#st_state}

接続状態を示します。アイコンが緑色の場合は接続済みです。

### 2. 接続ボタン {#st_connect}

文字がグレーの場合は接続不可で、レシーバーが挿入されていないことを示します。文字が白い場合は接続可能です。接続に問題がある場合は、[こちらを参照してください](../../tutorial/connect_and_use#how_to_solve_cannot_connect)。

### 3. 電源オフボタン {#st_power}

クリックするとすべて電源オフになります。特定のセンサーだけ電源をオフにしたい場合は、そのセンサーの詳細を開いて電源オフにするか（[こちらを参照](../info#close_single_tracker)）、充電ボックスに入れて電源オフにできます（[こちらを参照](../../tutorial/hardware_check#hardware_button_instroction)）。

### 4. モーションキャプチャモードの切り替え {#st_mode}

SteamVR を使用するユーザーのみ、VR シーンに切り替えて使用する必要があります。通常のシーン、例えばアニメーションの録画や非 VR シーンの配信などの場合は、PC モードに切り替えれば十分です。

注意：VR モードに切り替えた後、VR に接続されていない場合は自動的に PC モードに切り替わります。

VR に接続できない場合は[こちらを参照してください](../../third_party_software_access/steamvr/README.md#vr_cannot_connect)。

### 5. ログスイッチ {#st_log}

3D プレビューモードではスイッチが使用可能で、デフォルトではログは表示されません。右側のアイコンはログをクリアするためのものです。[3D プレビューを閉じる](../view#how_to_close_3d_preview)と、ログはデフォルトで表示されるようになり、閉じられなくなります。

### 6. ヘルプドキュメントボタン {#st_help}

クリックすると、現在のパネルに対応するヘルプドキュメントが開きます。

### 7. 詳細設定スイッチ {#st_advanced}

有効にすると、すべての詳細機能が表示されます。設定のエクスポートと読み込み、足底を肩に置き換える機能、センサーを2回叩く機能、`PC` 側で SteamVR 仮想トラッカーを出力する機能、通信チャンネルの変更、送信信号の強度、反磁性強度の変更などが含まれます。**これらの機能を使用する前に、必ず関連するヘルプドキュメントをお読みください！**

### 8. 読み込み / エクスポート / デフォルトに戻す {#st_config}

- **設定を読み込む**：以前にエクスポートした設定ファイルを読み込みます。
- **設定をエクスポート**：現在のすべての設定をファイルとして保存します。
- **デフォルトに戻す**：すべての設定をデフォルト値に戻します。

これらは詳細操作に属するため、使用前に現在の設定をエクスポートしてバックアップすることをお勧めします。

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="すべて展開" data-collapse-label="折りたたむ（項目ごとに表示）" aria-expanded="false">すべて展開</button></div>

<div class="rb-clear"></div>

<a id="calibrate"></a>

## 一般キャリブレーションパネル

<p class="rb-grid-lead">9 個のコントロール · カードをクリックすると対応する説明へ移動</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="一般キャリブレーションパネル図（クリック可能）">
<div class="rb-ui-head">
<span class="rb-ui-title">一般キャリブレーション</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="このパネルのデフォルト値を復元">↻</span><span class="rb-ui-act" title="ヘルプドキュメントを開く">?</span></span>
</div>
<div class="rb-ui-btn">キャリブレーション</div>
<div class="rb-ui-btn">詳細キャリブレーション</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-speed">
<label class="rb-ui-group-head" for="rbui-speed">キャリブレーション速度設定</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-param"><span>アダプティブキャリブレーション</span><span class="rb-ui-switch"><input id="rbui-autocal" type="checkbox" checked disabled aria-label="アダプティブキャリブレーション"><label class="rb-ui-switch-ui" for="rbui-autocal"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>初回動作待ち</span><span class="rb-ui-value">2.0 s</span></div>
<div class="rb-ui-param"><span>2回目以降の動作待ち</span><span class="rb-ui-value">1.0 s</span></div>
<div class="rb-ui-param"><span>静止判定時間</span><span class="rb-ui-value">0.50 s</span></div>
<div class="rb-ui-param"><span>静止角度しきい値</span><span class="rb-ui-value">8°</span></div>
</div>
</div>
</div>
<div class="rb-ui-cells">
<div class="rb-ui-cell"><span class="rb-ui-label">地磁気アシスト</span><span class="rb-ui-switch"><input id="rbui-geo" type="checkbox" checked disabled aria-label="地磁気アシスト"><label class="rb-ui-switch-ui" for="rbui-geo"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">反磁性モード</span><span class="rb-ui-switch"><input id="rbui-antimag" type="checkbox" disabled aria-label="反磁性モード"><label class="rb-ui-switch-ui" for="rbui-antimag"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">モーションスムージング</span><span class="rb-ui-switch"><input id="rbui-smooth" type="checkbox" checked disabled aria-label="モーションスムージング"><label class="rb-ui-switch-ui" for="rbui-smooth"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">対称キャリブレーション</span><span class="rb-ui-switch"><input id="rbui-sym" type="checkbox" checked disabled aria-label="対称キャリブレーション"><label class="rb-ui-switch-ui" for="rbui-sym"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-advanced">
<label class="rb-ui-group-head" for="rbui-advanced">詳細設定</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-row"><span>グラウンド IK</span><span class="rb-ui-switch"><input id="rbui-ground" type="checkbox" checked disabled aria-label="グラウンド IK"><label class="rb-ui-switch-ui" for="rbui-ground"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>音声と準備時間を並行</span><span class="rb-ui-switch"><input id="rbui-voice" type="checkbox" disabled aria-label="音声と準備時間を並行"><label class="rb-ui-switch-ui" for="rbui-voice"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>準備時間</span><span class="rb-ui-value">4 s</span></div>
<div class="rb-ui-row"><span>キャリブレーションキャッシュの有効期限を無視</span><span class="rb-ui-switch"><input id="rbui-ignore" type="checkbox" disabled aria-label="キャリブレーションキャッシュの有効期限を無視"><label class="rb-ui-switch-ui" for="rbui-ignore"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>前回のキャリブレーションキャッシュをクリア</span><span class="rb-ui-value">クリックで実行</span></div>
<div class="rb-ui-row"><span>足底 → 肩</span><span class="rb-ui-switch"><input id="rbui-shoulder" type="checkbox" disabled aria-label="足底を肩に置き換え"><label class="rb-ui-switch-ui" for="rbui-shoulder"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>六軸ノードを設定</span><span class="rb-ui-value">クリックで展開</span></div>
</div>
</div>
</div>
<div class="rb-ui-help">ヘルプドキュメント</div>
</div>
<p class="rb-ui-hint">図：スイッチはデフォルト状態、折りたたみ領域はクリックで展開できます。実際の表示はソフトウェアに従ってください。</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#cal_btn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">キャリブレーション</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>装着のたびに必要</span>
  </span>
</a>
<a class="rb-feature" href="#cal_adv">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><path d="M12 8v8M8 12h8"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">詳細キャリブレーション</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>必要に応じて使用</span>
  </span>
</a>
<a class="rb-feature" href="#cal_speed">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"></path><circle cx="9" cy="8" r="2.2"></circle><circle cx="15" cy="16" r="2.2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">キャリブレーション速度設定<span class="rb-tag is-new">新規</span></span>
    <span class="rb-feature-state">デフォルトは折りたたみ · 展開可能</span>
  </span>
</a>
<a class="rb-feature" href="#cal_geo">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 7l7-4 7 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">地磁気アシスト<span class="rb-tag is-old">V01 では六軸</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>デフォルトはオン</span>
  </span>
</a>
<a class="rb-feature" href="#cal_antimag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">反磁性モード</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>デフォルトはオフ</span>
  </span>
</a>
<a class="rb-feature" href="#cal_smooth">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 12c3-5 6 5 9 0s6 5 9 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">モーションスムージング<span class="rb-tag is-old">旧称フィルター</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>デフォルトはオン</span>
  </span>
</a>
<a class="rb-feature" href="#cal_sym">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">対称キャリブレーション</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>デフォルトはオン</span>
  </span>
</a>
<a class="rb-feature" href="#cal_more">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">詳細設定の折りたたみ領域<span class="rb-tag is-new">新規 4 項目</span></span>
    <span class="rb-feature-state">デフォルトは折りたたみ</span>
  </span>
</a>
<a class="rb-feature" href="#cal_reset">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6"></path><path d="M20 4v5h-5"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">リセットとヘルプ</span>
    <span class="rb-feature-state">全パネル共通</span>
  </span>
</a>
</div>
</div>

### 1. キャリブレーション {#cal_btn}

一般キャリブレーションでは、A-Pose、S-Pose、T-Pose の3つの姿勢を順に取り、全身の向きの基準を確立します。装着が完了するたび、また場所を変えた後は再キャリブレーションが必要です。動作のコツとキャリブレーションの詳細は[こちらを参照してください](../../tutorial/connect_and_use#pose_calibration)。

キャリブレーション中、ソフトウェアは音声と進捗のヒントで姿勢の切り替えを案内します。ヒントを聞いたら次の姿勢を安定して保ち、収集が始まってから自然に呼吸してください。大きく息を吸ったり吐いたり、何度も調整したりしないでください。

キャリブレーションに失敗した場合は、次の原因が考えられます：

* 装着が装着モードに合っていない、[こちらを参照してください](../../tutorial/instroction_for_straps#follow_mode)
* 誤って置換ポイントに触れた、[こちらを参照してください](../remap#tracker_replace)
* USB ドライバーの問題によるもの、[こちらを参照してください](../../tutorial/connect_and_use#how_to_solve_cannot_connect)

### 2. 詳細キャリブレーション {#cal_adv}

キャリブレーションボタンと比べて、こちらでは B-Pose が追加されており、主に頭部、胸部、腰部ノードのヨー角キャリブレーションに使用されます。その他は `キャリブレーション` 機能と同じです。

### 3. キャリブレーション速度設定 {#cal_speed}

上の図で「キャリブレーション速度設定」を展開すると、この5項目が表示されます。

「キャリブレーション速度設定」をクリックすると、このパラメータ群を展開できます。キャリブレーションの流れのテンポを制御するためのもので、各姿勢をどれだけ待つか、どの状態なら「静止」とみなすかを決めます。

**アダプティブキャリブレーション**（デフォルトでオン）は収集するタイミングを決定します。オンにすると、キャリブレーションは固定のカウントダウンで機械的に進むのではなく、ソフトウェアがリアルタイムにあなたの状態を判断します。姿勢を整えて体がほぼ安定すると、その姿勢のデータ収集を開始します。まだ調整中で体が揺れ続けている場合、画面は待機状態のままとなり、「ピッ」という通知音を鳴らして、安定するまで待ちます。これにより、まだ姿勢が整っていないのに先に進んでしまうことも、姿勢が整ったのに待たされ続けることも防げます。

アダプティブキャリブレーションに加えて、キャリブレーションのテンポを手動で制御することもできます：

| パラメータ | デフォルト値 | 役割 | 調整するタイミング |
| :--- | :--- | :--- | :--- |
| アダプティブキャリブレーション | オン | ソフトウェアが安定したかどうかを判断し、安定すれば収集、不安定なら待機を継続 | 通常はオンのまま |
| 初回動作待ち | 2.0 s | 最初の姿勢を始める前の準備時間 | 装着に時間がかかる場合や位置を探す必要がある場合は大きく |
| 2回目以降の動作待ち | 1.0 s | 2番目、3番目の姿勢に切り替える前の準備時間 | 動作に慣れている場合は小さく |
| 静止判定時間 | 0.50 s | どれだけ連続して静止していれば「静止」と判定するか | 常に「まだ動いている」と判定される場合は小さく |
| 静止角度しきい値 | 8° | 許容される姿勢の揺れ幅。超えるとまだ動いているとみなす | 軽い揺れで失敗する場合は大きく |

キャリブレーションが何度も「静止待ち」で止まってしまう場合は、まず静止角度しきい値を大きくし、それから静止判定時間を短くすることを検討してください。この2項目は、ストラップを装着し直すよりはるかに楽です。

### 4. 地磁気アシスト（V01 以前のバージョンでは「六軸モード」） {#cal_geo}

**地磁気アシスト**は、ヨー角を磁力計で補正するかどうかを決めます：

* **オン**（デフォルト）：磁力計でヨーを補正します。長時間使用してもドリフトしませんが、効果は周囲の磁場の影響を受けます。
* **オフ**：旧バージョンでいう**六軸モード**で、磁力計を使用しないため磁場の干渉をまったく受けません。その代わりジャイロスコープが徐々にドリフトし、長時間使用するとヨー角がずれるという現象が現れます。

:::note 旧バージョンからアップグレードしたユーザー
V01 以前のソフトウェアでは、このスイッチは「六軸モード」と呼ばれ、ロジックも逆でした。当時は「六軸モードをオンにする」ことが磁力計を**使用しない**ことを意味していました。V02 では「地磁気アシスト」に改名され、デフォルトでオンになっています。以前の六軸モードに戻したい場合は、「地磁気アシスト」を**オフ**にしてください。
:::

#### ヨー角のずれ（ヨー角が傾いた）の具体的な現れ {#head_angle_slant_behavior}

* 立っているときに傾く場合、例えば胸部では、自転するような動きになります
* 前傾するときに傾く現れは、真っ直ぐ前へ腰を曲げたつもりが、斜め前へ曲がってしまうことです
* 横になっているとき、例えば脚を体と一直線に保っているつもりが、傾くと脚と体の間に水平方向の角度ができ、例えば両脚が右に傾いてしまう、といった現れになります。

磁場環境の測定については、[こちらを参照してください](../../QA/magnet)

### 5. 反磁性モード {#cal_antimag}

- 磁場環境で特定のポイントだけ状態が悪い場合、反磁性モードをオンにできます
- 体が小さく揺れたときにセンサーがより速く追従してほしい場合、反磁性モードをオンにできます
  > 例えば左右に揺れる場合、反磁性モードは非反磁性モードより追従が速くなります。非反磁性モードは小さな揺れでは追従が遅くなりますが、大きな揺れでは影響は大きくありません。

:::info 反磁性モードをオフにするタイミング

* 大きな動きのダンスをするユーザーは、反磁性モードをオフにすることをお勧めします。また、6軸モードの使用もお勧めしません。ダンスをするユーザーは磁場環境の良い場所で行うことをお勧めします。

&emsp;&emsp;&emsp;&emsp;もちろん、将来的にプロフェッショナル版のセンサーを発売する可能性があり、ジャイロスコープの性能が向上して、磁力計を使用しない大きな動きのダンスモードを備える可能性もあります。ご期待ください。
* 全体の磁場が乱れている場合、例えば近くに変圧器がある、部屋に大きなスピーカーがあり磁場の放射範囲が広い、鉄製のスプリングベッドで使用する、といった場合は、6軸モード（つまり地磁気アシストをオフ）をオンにすることをお勧めします。

:::

反磁性スイッチはトラッカーに記憶されます。つまり、オンとオフを切り替えるたびに結果がトラッカーに保存され、ソフトウェアの設定には保存されません。

### 6. モーションスムージング（旧版では「フィルター」） {#cal_smooth}

動作の揺れを滑らかにするためのもので、通常はオンにすることをお勧めします。特定の部位の揺れがまだ大きい場合は、以下を確認してください：

* まず装着が揺れの原因になっていないか確認します。例えばトラッカーが浮いている場合です
* 反磁性レベルを確認します。通常は 12 に設定することをお勧めします。揺れが発生した場合は 12 に調整して再テストしてください。調整は[こちらを参照してください](config#update_reject_mag_and_strenth)

### 7. 対称キャリブレーション {#cal_sym}

ここのスイッチはキャリブレーション時にのみ有効で、主に磁場ヨー角の測定誤差を解消するために使用されます（磁場ヨー角の測定はキャリブレーション動作に基づいて行われ、キャリブレーション動作には誤差があり、磁場自体にも揺れがあるため、測定にも誤差が生じます）。通常はオンにすることをお勧めします【6軸モードでは自動的にオフになります】。具体的な働きは、キャリブレーション時に同じ水平位置で左右のトラッカーのヨー角の平均を取ることです。例えば左上腿の現在の立ち方向のヨー角が10度、右上腿の測定が20度の場合、15度の平均を採用します。

左右の両脚が同じ水平高さにあり、磁場のヨー方向の差が大きい場合にのみオフにする必要があります。一般的に、同じ高さで磁場の差が大きい場合は磁場環境が悪いことを示しており、6軸の使用をお勧めします。

磁場環境の測定については、[こちらを参照してください](../../QA/magnet)

### 8. 詳細設定の折りたたみ領域 {#cal_more}

上の図で「詳細設定」を展開すると、このグループが表示されます（デフォルトは折りたたみ）。

パネル下部中央の `⌄` をクリックして展開します。このグループは V02 で新たに追加または収められた詳細項目で、デフォルトでは折りたたまれており、一般ユーザーは変更する必要はありません。

* **グラウンド IK**：両足の不均衡を調整するためのものです。例えば座った後、片足は地面にあり、もう片方の足が地面から 2cm 浮いているような場合です。同時に、両足の切り替え時の上下の揺れも緩和できます。
* **音声と準備時間を並行**：音声ヒントと準備時間を同時に進行させます。デフォルトはオフです。
* **準備時間**：キャリブレーション開始前の準備時間で、デフォルトは 4 s です。
* **キャリブレーションキャッシュの有効期限を無視**：前回のキャリブレーションキャッシュが期限切れかどうかをチェックしなくなります。
* **前回のキャリブレーションキャッシュをクリア**：前回のキャリブレーションで残ったキャッシュデータを消去します。キャリブレーションが繰り返し異常になり、装着と磁場に問題がないことを確認した場合は、まずキャッシュを一度クリアしてからキャリブレーションしてください。
* **足底 --> 肩**：詳細機能で、オンにすると足底が自動的に肩に置き換えられ、左脚は左肩、右脚は右肩に対応します。オンにした後、`AI Engine` を有効にする必要があります。
* **六軸ノードを設定**：クリックして開くと、どのポイントで六軸機能を有効にするかを指定できます。デフォルトではすべて有効で、チェックを外したポイントは六軸モード以外を使用します。

### 9. リセットとヘルプ {#cal_reset}

パネル右上の2つのアイコン：`↻` はこのパネルのパラメータをデフォルト値にリセットし、`?` は現在のパネルのヘルプドキュメントを開きます。以降のパネルでもこの2つのアイコンの機能は同じため、繰り返し説明しません。

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="すべて展開" data-collapse-label="折りたたむ（項目ごとに表示）" aria-expanded="false">すべて展開</button></div>

<div class="rb-clear"></div>

<a id="cal_pc_panel"></a>

## PC パネル

<p class="rb-grid-lead">8 個のコントロール · 機能一覧から対応する説明を確認</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="PC パネル図">
<div class="rb-ui-head">
<span class="rb-ui-title">PC</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="このパネルのデフォルト値を復元">↻</span><span class="rb-ui-act" title="ヘルプドキュメントを開く">?</span></span>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>フレームバッファ</span><span class="rb-ui-switch"><input id="rbui-pc-buf" type="checkbox" checked disabled aria-label="フレームバッファ"><label class="rb-ui-switch-ui" for="rbui-pc-buf"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>左右ミラー</span><span class="rb-ui-switch"><input id="rbui-pc-mir" type="checkbox" checked disabled aria-label="左右ミラー"><label class="rb-ui-switch-ui" for="rbui-pc-mir"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>AIエンジン</span><span class="rb-ui-row-end"><span class="rb-ui-select">with_foot</span><span class="rb-ui-switch"><input id="rbui-pc-ai" type="checkbox" checked disabled aria-label="AIエンジン"><label class="rb-ui-switch-ui" for="rbui-pc-ai"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>原点リセット</span><span class="rb-ui-row-end"><span class="rb-ui-muted">自動リセット間隔</span><span class="rb-ui-value">0</span><span class="rb-ui-muted">min</span></span></div>
<div class="rb-ui-row"><span>ヨーリセット</span><span class="rb-ui-row-end"><span class="rb-ui-muted">待機をスキップ</span><span class="rb-ui-switch"><input id="rbui-pc-skip" type="checkbox" disabled aria-label="待機をスキップ"><label class="rb-ui-switch-ui" for="rbui-pc-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>移動をロック</span><span class="rb-ui-switch"><input id="rbui-pc-lockx" type="checkbox" disabled aria-label="移動をロック"><label class="rb-ui-switch-ui" for="rbui-pc-lockx"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>高さをロック</span><span class="rb-ui-switch"><input id="rbui-pc-locky" type="checkbox" disabled aria-label="高さをロック"><label class="rb-ui-switch-ui" for="rbui-pc-locky"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>位置オフセット(m)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span></span></div>
<div class="rb-ui-row"><span>ヨー角(°)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">姿勢フリーズ</span><span class="rb-ui-switch"><input id="rbui-pc-freeze" type="checkbox" disabled aria-label="姿勢フリーズ"><label class="rb-ui-switch-ui" for="rbui-pc-freeze"><span class="rb-ui-knob"></span></label></span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>VMC 出力</span><span class="rb-ui-row-end"><span class="rb-ui-muted">VMC ポート番号</span><span class="rb-ui-value">39539</span><span class="rb-ui-switch"><input id="rbui-pc-vmc" type="checkbox" checked disabled aria-label="VMC 出力"><label class="rb-ui-switch-ui" for="rbui-pc-vmc"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>VMC スケール</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:60%"></span><span class="rb-ui-slider-knob" style="left:60%"></span></span><span class="rb-ui-value">1.000</span></div>
<div class="rb-ui-row"><span>VR 出力</span><span class="rb-ui-switch"><input id="rbui-pc-vrout" type="checkbox" disabled aria-label="VR 出力"><label class="rb-ui-switch-ui" for="rbui-pc-vrout"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-action">録画開始</div>
<div class="rb-ui-action rb-ui-muted">録画停止</div>
</div>
<div class="rb-ui-help">ヘルプドキュメント</div>
</div>
<p class="rb-ui-hint">図：インターフェースの状態はソフトウェアに従ってください。</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#pc_buffer">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16v12H4z"></path><path d="M4 10h16"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">フレームバッファ</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>デフォルトはオン</span>
  </span>
</a>
<a class="rb-feature" href="#pc_mirror">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">ミラーモード</span>
    <span class="rb-feature-state">必要に応じてオン</span>
  </span>
</a>
<a class="rb-feature" href="#pc_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"></rect><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">AI エンジン</span>
    <span class="rb-feature-state">with foot / no foot</span>
  </span>
</a>
<a class="rb-feature" href="#pc_transform">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M3 12h18"></path><path d="M12 3l-3 3M12 3l3 3M21 12l-3-3M21 12l-3 3"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">位置・向き・姿勢</span>
    <span class="rb-feature-state">配信・アニメーションでよく使用</span>
  </span>
</a>
<a class="rb-feature" href="#pc_output">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 12h12"></path><path d="M12 6l6 6-6 6"></path><path d="M20 5v14"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">外部プロトコル出力</span>
    <span class="rb-feature-state">サードパーティソフト連携</span>
  </span>
</a>
<a class="rb-feature" href="#pc_record">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">録画とオフライン読み込み</span>
    <span class="rb-feature-state">fbx6 は旧形式</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a4 4 0 0 0-4 4v10a4 4 0 0 0 8 0V7a4 4 0 0 0-4-4z"></path><path d="M9 9h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">ダブルタップキャリブレーション · 胸部</span>
    <span class="rb-feature-state">詳細機能</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 3h8v6H8z"></path><path d="M6 15a6 6 0 0 0 12 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">ダブルタップキャリブレーション · 腰部</span>
    <span class="rb-feature-state">詳細機能</span>
  </span>
</a>
</div>
</div>

ここの設定は VR 使用ユーザーには影響しません。VR ユーザーはここをスキップできます。

### 1. フレームバッファ {#pc_buffer}

デフォルトでは、PC では2フレームのバッファ（約 34ms）が入ります。バッファにより安定性が増し、例えばドリフトが小さくなる場合があります。上半身のみを使用するユーザーはオフにすると追従がよりリアルタイムになります。フレームバッファは `AI Engine` をオンにするとデフォルトで有効になりません。

### 2. ミラーモード {#pc_mirror}

左右ミラーで、配信者ユーザーが必要とする場合があります。鏡を見るように左右が反転します。

### 3. AI エンジン {#pc_ai}

> オンにすると、キャラクター全体の移動と足底の接地は、従来のアルゴリズムやルールではなく `AI` モデルによって判定されます。

> `PC` 版の AI エンジンは2種類のモデルをサポートしています。両足にセンサーを装着するモデル（`with foot`）と、両足にセンサーを装着しなくてもよいモデル（`no foot`）です。

> 両足にセンサーを装着していないのに `with foot` モデルを選択した場合、そのモデルは両足のセンサーデータを使用するため、自動的に `no foot` に切り替わります。一方 `no foot` モードは両足にセンサーを装着した状態もサポートします。

### 4. 位置と向きおよび姿勢 {#pc_transform}

- 慣性モーションキャプチャの原点はドリフトしやすいため、原点（つまり最初の位置）を直接リセットできます。リセット間隔は自分で設定でき、デフォルトの 0 分では自動リセットされません。`n` 分に設定すると、`n` 分ごとにキャラクターの移動をリセットします。

- キャラクターの水平面上の移動と垂直面の移動をロックすることもできます。この2つの機能は配信者ユーザー一般に需要があります。

- キャラクターの基準位置と向きを手動で調整できます。デフォルトは原点です。アニメーションや配信のユーザーが使用できます。例えば一部の配信者は部屋が狭く、ディスプレイに向かって `T-Pose` を取れないため、動作キャリブレーションを完了した後にキャラクターの向きを変更できます。

- 位置は `x y z` の順で、右手座標系であり、グローバル移動を表します。`x` の正方向は画面の右側、`y` の正方向は空間の上方、`z` の正方向は画面の内側から外側を向きます。最大値は 99.9 メートルです。角度はキャラクターの向きを表します。

- 姿勢フリーズは配信者ユーザー向けに開発された機能で、姿勢を固定して他の手間のかかる用事を処理したり、姿勢が露出するのを防いだりするために使います。スイッチをオンにすると、オンにした瞬間の姿勢で固定されます。オフにすると、現在のリアルタイムなモーションキャプチャ状態に戻ります。

### 5. 外部プロトコル出力 {#pc_output}

**VMC 出力**

VMC プロトコルを利用するユーザーが使います。サードパーティのソフトウェアが VMC プロトコル経由で接続している場合は、VMC 出力をオンにする必要があります。

- オフにした後にポート番号を調整し、それから再度オンにできます。
- VMC スケールは主にキャラクターのボーンを合わせるために使います。rebocap で駆動しているキャラクターボーンが目的のボーンと一致しない場合、足が滑ったり、足底が浮いたり、足が床にめり込んだりする現象が起こります。ここを調整することで緩和できます。ただし VRM モデルを使用している場合は、VRM モデルをアップロードし、ここを 1.0 に設定することを強くお勧めします。その他のモデルでより良い表現を望む場合も、ボーンをアップロードすることをお勧めします。ボーンは Blender プラグインでエクスポートでき、具体的なエクスポート方法は [Blender プラグインの使用](../../plugins/blender#skeleton_export) を参照してください。

**VR 出力**（詳細機能）

> オンにすると、SteamVR に接続している場合は仮想トラッカーが自動的に SteamVR へ出力されます。トラッカー出力ノードを変更する必要がある場合は、一時的に `VR` パネルに切り替えて VR 出力設定を変更し、その後戻してください。ここで出力されるのは現在の仮想ボーン上のトラッキングポイントの位置で、ヘッドセットの影響を受けません。

> 以下はコミュニティが提供するヘッドセットなしで SteamVR を使用する手順です。公式は一切の結果に責任を負いません。参考情報としてのみご利用ください。中国語のみで提供されており、他言語版はブラウザの翻訳機能を各自でご利用ください：https://forum.rebocap.site/t/vmt-rebocap/240

### 6. 録画とオフライン読み込み機能 {#pc_record}

**録画機能**

> 基本的な使用手順は、録画開始 → 録画終了 → モーションのエクスポートです。ここでは fbx、bvh、dae の3種類をエクスポートできます。将来的には `MMD` アニメーションのサポートも検討しています。

> なお、fbx6 は従来の fbx 形式であり、最新のソフトウェアの多くは従来の fbx 形式をサポートしていません。

> エクスポートされた FBX ボーンは `Mixamo` と互換性があり、`Blender` やその他の 3D ソフトウェアに直接インポートできます。ルートアニメーションと `T-Pose` の追加はオプションです。デフォルトではモーションキャプチャで移動するのは臀部ノードで、ルートアニメーションの場合はルートノードが移動します。また、アニメーションの開始部分を `T-Pose` のデフォルト姿勢にしたい場合は、このオプションをオンにできます。

> FBX を使ってアニメーションを制作する場合は、エクスポートされた FBX のボーンの絶対方向ではなく、必ず回転情報を使用してください。今後、コミュニティメンバーに依頼してモーションキャプチャデータでアニメーションを制作する動画を公開する予定です。

<span id="offline-playback" class="legacy-anchor-alias" aria-hidden="true"></span>

**オフライン読み込み**

> 用途：エクスポートした `.rebo_anim` の生記録データをオフラインで読み込んで再生するために使用します。

> 使い方：「オフライン読み込み」をクリックし、生記録データファイルを選択すると、アニメーションの自動再生が始まり、オンライン時と同じになります。読み込む前にユーザーボーンを変更したり、`IK` を使用するか、`AI Engine` を使用するかなどを選択したりでき、モーションキャプチャパラメータの変更はリアルタイムで反映されます。

> 再生速度は調整できますが、SDK の出力フレームレートが変化します。現在はサンプリングや補間のポリシーはありません。再生の一時停止、再生開始、ループ再生などが可能です。再生が完了しても、再生状態の制御ボタンのテキストは変化しません。再度再生する場合は、再生制御ボタンを2回クリックしてください。

> 録画したアニメーションは 60 フレームレートなので、時間から目的のフレーム番号を計算できます。例えば 10.5 秒にジャンプしたい場合は 630 フレームにジャンプします。フレーム番号を変更すると即座にジャンプします。

:::info 公式デフォルトデータの使用について

自身のソフトウェアが対応しているか、あるいは効果を確認したい場合は、オフラインを使用できます。現在の段階ではオフラインデータは1本のダンス動画です。事前にボーンをアップロードし、`AI Engine` に変更し、`with foot` モードを使用し、`Ground IK` をオンにすることをお勧めします。

データ収録時にモーションキャプチャ担当者が腰部センサーを股関節ではなく腹部に装着していたため、モーションキャプチャパラメータの `IK` パラメータで腰部の柔軟性を 1.3、IK ウェイトを 1.4、脚の曲げを 3.5 付近に変更することをお勧めします。

:::

### 7. ダブルタップキャリブレーション - 胸部 {#pc_tap_chest}

オンにすると、センサーをダブルタップすることで機能をトリガーできます。胸部のダブルタップは原点リセットに使用します。

注意：ダブルタップとはセンサーを叩くことであり、センサーのボタンをダブルクリックすることではありません！ボタンを誤って押さないでください！叩く間隔は最長 0.45 秒、最短 0.2 秒で、ある程度の力で叩く必要があります。

### 8. ダブルタップキャリブレーション - 腰部 {#pc_tap_waist}

オンにすると、センサーをダブルタップすることで機能をトリガーできます。胸部のダブルタップは原点リセット、腰部のダブルタップは動作キャリブレーションのトリガーに使用します。

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="すべて展開" data-collapse-label="折りたたむ（項目ごとに表示）" aria-expanded="false">すべて展開</button></div>

<div class="rb-clear"></div>

<a id="vr_pannel"></a>

## VR パネル

<p class="rb-grid-lead">20 個のコントロール · 機能一覧から対応する説明を確認</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="VR パネル図">
<div class="rb-ui-head">
<span class="rb-ui-title">SteamVR</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="このパネルのデフォルト値を復元">↻</span><span class="rb-ui-act" title="ヘルプドキュメントを開く">?</span></span>
</div>
<div class="rb-ui-row"><span class="rb-ui-action-grow">ヨーリセット</span><span class="rb-ui-row-end"><span class="rb-ui-muted">待機をスキップ</span><span class="rb-ui-switch"><input id="rbui-vr-skip" type="checkbox" checked disabled aria-label="待機をスキップ"><label class="rb-ui-switch-ui" for="rbui-vr-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>高フレームレートモード</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-fps" type="checkbox" checked disabled aria-label="高フレームレートモード"><label class="rb-ui-switch-ui" for="rbui-vr-fps"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">フレームレート制御</span><span class="rb-ui-select">180 FPS</span></span></div>
<div class="rb-ui-row"><span>ヘッドセットの位置と角度</span><span class="rb-ui-row-end"><span class="rb-ui-muted">100.0 0.0 0.0 (CM)</span><span class="rb-ui-value">0°</span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>足滑り防止</span><span class="rb-ui-switch"><input id="rbui-vr-antislip" type="checkbox" disabled aria-label="足滑り防止"><label class="rb-ui-switch-ui" for="rbui-vr-antislip"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>地面衝突IK</span><span class="rb-ui-switch"><input id="rbui-vr-ground" type="checkbox" checked disabled aria-label="地面衝突IK"><label class="rb-ui-switch-ui" for="rbui-vr-ground"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>自動リセット</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-recenter" type="checkbox" disabled aria-label="自動リセット"><label class="rb-ui-switch-ui" for="rbui-vr-recenter"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">リセットしきい値</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:55%"></span><span class="rb-ui-slider-knob" style="left:55%"></span></span><span class="rb-ui-value">40</span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>SteamVR 出力ノードを設定</span><span class="rb-ui-row-end"><span class="rb-ui-select">クリックで展開して確認</span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>電源オフ時に自動非表示</span><span class="rb-ui-switch"><input id="rbui-vr-autohide" type="checkbox" disabled aria-label="電源オフ時に自動非表示"><label class="rb-ui-switch-ui" for="rbui-vr-autohide"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>脚部ノード統合</span><span class="rb-ui-switch"><input id="rbui-vr-legmerge" type="checkbox" disabled aria-label="脚部ノード統合"><label class="rb-ui-switch-ui" for="rbui-vr-legmerge"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>位置診断</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-diag" type="checkbox" disabled aria-label="位置診断"><label class="rb-ui-switch-ui" for="rbui-vr-diag"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">距離</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:40%"></span><span class="rb-ui-slider-knob" style="left:40%"></span></span><span class="rb-ui-value">100</span></span></div>
</div>
<div class="rb-ui-row"><span>バーチャル地面の高さ</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">cm</span></span></div>
<div class="rb-ui-row"><span>AIエンジン</span><span class="rb-ui-switch"><input id="rbui-vr-ai" type="checkbox" checked disabled aria-label="AIエンジン"><label class="rb-ui-switch-ui" for="rbui-vr-ai"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-sub rb-ui-sub-left">タップ割り当て</div>
<div class="rb-ui-tap">
<span class="rb-ui-tap-item"><b>7 胸部</b><em>VR · ヨーリセット</em></span>
<span class="rb-ui-tap-item"><b>0 腰部</b><em>VR · 動作キャリブレーション</em></span>
</div>
<div class="rb-ui-action">タップルールを管理</div>
<div class="rb-ui-help">ヘルプドキュメント</div>
</div>
<p class="rb-ui-hint">図：インターフェースの状態はソフトウェアに従ってください。</p>
</div>
<div class="rb-feature-grid cols-2">
<a class="rb-feature" href="#vr_conn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">SteamVR 接続状態</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>接続成功＝緑</span>
  </span>
</a>
<a class="rb-feature" href="#vr_yaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">ヨーリセット</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>ずれたらリセット</span>
  </span>
</a>
<a class="rb-feature" href="#vr_hmd">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">ヘッドセット位置情報</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>単位 cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_antislip">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">足滑り防止</span>
    <span class="rb-feature-state">激しくないダンスに推奨</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ground">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">地面衝突 IK</span>
    <span class="rb-feature-state">両足の不均衡を修正</span>
  </span>
</a>
<a class="rb-feature" href="#vr_recenter">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">自動リセット</span>
    <span class="rb-feature-state">約1秒静止でトリガー</span>
  </span>
</a>
<a class="rb-feature" href="#vr_follow">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">胸 / 腰をヘッドセットに追従</span>
    <span class="rb-feature-state">必要に応じてオン</span>
  </span>
</a>
<a class="rb-feature" href="#vr_vtracker">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">仮想ポイント</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>必要に応じて設定</span>
  </span>
</a>
<a class="rb-feature" href="#vr_autohide">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">電源オフ時に自動非表示</span>
    <span class="rb-feature-state">必要に応じてオン</span>
  </span>
</a>
<a class="rb-feature" href="#vr_legmerge">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">脚部ノード統合</span>
    <span class="rb-feature-state">VRC 推奨位置</span>
  </span>
</a>
<a class="rb-feature" href="#vr_diag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">位置診断</span>
    <span class="rb-feature-state">原因特定の補助</span>
  </span>
</a>
<a class="rb-feature" href="#vr_floor">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">バーチャル地面の高さ</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>デフォルト 0 cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">AI エンジン</span>
    <span class="rb-feature-state">5点モーションキャプチャに対応</span>
  </span>
</a>
<a class="rb-feature" href="#vr_loco">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">その場歩行 & 位置置換</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>マスタースイッチ</span>
  </span>
</a>
<a class="rb-feature" href="#vr_walk">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">その場歩行設定</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>先にマスタースイッチをオン</span>
  </span>
</a>
<a class="rb-feature" href="#vr_armyaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">腕のヨー角キャリブレーション</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>必要に応じてオン</span>
  </span>
</a>
<a class="rb-feature" href="#vr_replace">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">コントローラー位置を置換</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>先にマスタースイッチをオン</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">胸部ダブルタップ</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>詳細機能</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">腰部ダブルタップ</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>詳細機能</span>
  </span>
</a>
<a class="rb-feature" href="#vr_auto_height">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">VR 自動身長</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>デフォルトでオン</span>
  </span>
</a>
</div>
</div>

### 1. SteamVR 接続状態表示 {#vr_conn}
接続に成功している場合は緑色で表示され、それ以外は接続されていません。接続できない場合は[こちらを参照してください](../../third_party_software_access/steamvr/README.md#vr_cannot_connect)

### 2. ヨーリセット {#vr_yaw}
ヨーリセットの際は、全身の側面方向に角度が付かないようにし、人体の側面軸を中心に回転させてください。例えば立っているときは A ポーズを保ち、座っているときは膝を真っ直ぐ前へ向け、横になっているときは体が一直線になるようにします。**腕のヨー角キャリブレーションは別の「腕のヨー角キャリブレーション」スイッチで制御されます**。このスイッチをオンにし、腕の出力ノードが有効になっている場合、ヨーキャリブレーションは腕のヨー角も同時に補正します。

ここの機能は主にヨーが傾いた後のキャリブレーションに使います。ヨーが傾いた現れは[こちら](#head_angle_slant_behavior)を参照してください。キャリブレーション後も傾きが残る場合は、次の3つの要因を確認してください：
   * ストラップ自体が傾いている
   * **スタンドアロン HMD のセーフティエリア内にある、またはセーフティエリアを超えている**。セーフティエリアを拡大するか、セーフティエリアをオフにできますが、まず拡大することを優先してください。
   * vrc toolkit などでヨー角を変更している場合は、0 にリセットする必要があります

ここのクイックスキップスイッチは、主にヨーキャリブレーションの時間を短縮するためのものです。オフの場合は時間を確保するためのヒントが表示され、オンにするとヒントの時間は確保されなくなります。

### 3. ヘッドセット位置情報 {#vr_hmd}
ここにはヘッドセットの位置が表示されます。単位は CM で、2番目の値は高さ、最も右側はヘッドセット自体のピッチ角です。

### 4. 足滑り防止 {#vr_antislip}
足滑り防止をオフにすると、体のポイントの駆動は完全にヘッドセットの位置に従い、足底が地面に固定されることはありません。そのためデフォルトモードでは必ず足滑りが発生します。体の骨格を現実と一致させることで緩和できます。

また、キャラクターの足底の高さが約 20cm を超えると、内部計算も自動的にデフォルトモードに切り替わります。足滑り防止をオンにすると、足底は強制的に床に貼り付きます。素早い動作でなければより自然に表現されます。一般的に激しくないダンスでの使用をお勧めします。

### 5. 地面衝突 IK {#vr_ground}
> 両足の不均衡を調整するために使用します。例えば座った後、片足は地面にあり、もう片方の足が地面から 2cm 浮いているような場合です。同時に、両足の切り替え時の上下の揺れも緩和できます。

### 6. 自動リセット機能 {#vr_recenter}
ここの自動リセットは、ユーザーが全身を約1秒静止させるとトリガーされます。リセットしきい値とは、現在の姿勢とフォローモード（つまり完全にヘッドセットの位置に従う）姿勢での仮想トラッカーの距離を指します。リセットしきい値を超える距離のトラッカーが存在すると、リセットが発生します。したがって、しきい値が低すぎるとリセットが頻繁に発生し、トラッカーが時々小さく瞬間移動するように見えます。

リセット後、トラッカーは直ちにフォローモードでの位置に戻ります。リセット結果が正しくない場合は、フォローモードに切り替えて確認してください。ヨー角自体が傾いているか、ストラップ自体が傾いている可能性があります。

### 7. 胸|腰 ヘッドセット追従 {#vr_follow}
デフォルトでは、足滑り防止スイッチがオンの場合、すべてのノード位置はヘッドセットと足底の位置を組み合わせて決定されます。ここのスイッチをオンにすると、胸部と腰部のノード位置はヘッドセットの位置のみで決定されます。

### 8. 仮想ポイント {#vr_vtracker}
 ここでは表示する仮想トラッカーを制御し、自由に設定できます。例えばデフォルトでは腕がオンになっていますが、ここをクリックして腕のポイントをオフにできます。VRC モードをオンにすると、上腿と下腿のセンサーが統合され、膝の位置に配置されます。プレイヤーは状況に応じてオン/オフを選択できます。VRC モードをオンにしても必ずしも VRC 内での挙動が良くなるとは限りません。ここのオプションは、主に仮想トラッカーを VRC IK の計算により適した位置に配置するためのもので、効果がより良くなることを意味するものではありません。VRC IK は多くの要因の影響を受けます。例えば仮想骨格が実際の人間と一致しているかなどです。

### 9. 電源オフ時に自動非表示 {#vr_autohide}
 使用していないセンサーを自動的に非表示にします。ただし、ここには特殊なケースがあります。脚部ノード統合機能を使用している場合、足底センサーは非表示機能の対象外になります。

### 10. 脚部ノード統合 {#vr_legmerge}
 上腿と下腿の仮想センサーを膝関節に統合します。ここも VRC でデフォルト推奨されるセンサー関節位置ですが、VRC 内での表現がより良くなることを意味するわけではありません！

### 11. 位置診断 {#vr_diag}
機能はトラッカーの位置精度を補助的に判断するためのものです。オンにすると、自分自身の真正面に新しい仮想トラッカーの組が複製表示されます。距離の単位は cm で、スライダーで調整できます。仮想トラッカーを確認したい場合は、steamVR のデフォルトシーンに切り替えて確認することをお勧めします！reborn や VRC などのサードパーティソフトでは、特別なモードでない限り仮想トラッカーは通常見えません。

### 12. バーチャル地面の高さ {#vr_floor}
 ベッドの上など地面より高い場所や、元の地面より低い場所で使用する際に、バーチャル地面の高さを調整するためのものです。その他の状況でも実際に合わせて設定できます。例えば一部のプレイヤーは、バーチャル地面の高さを地面より 3〜5cm ほど高く設定すると IK 演算の空間が広がり、全体的な効果が少し良くなるとしています。

### 13. AI エンジン {#vr_ai}
 AI エンジンをオンにすると、5点モーションキャプチャに対応します。足首に2点（足首から約 5cm 上を推奨）、太腿に2点、腰部に1点の装着が最小のポイント要件です。その他のポイントは実際の状況に応じて自分で装着できます。装着しない場合、AI モデルが足底と胸部ノードの向きを予測します。

### 14. 「その場歩行 & 位置置換」機能スイッチ {#vr_loco}
 これら2つの機能は、rebocap プラグインが SteamVR 内部のハンドコントローラー入力をインターセプトする方式で実現しています。公式のストリーミングツール、例えば `steam link`、`pico connect` などには影響しませんが、VD ストリーミング（VirtualDesktop）では、ハンドコントローラー状態から指トラッキング状態へ切り替えられなくなります。この機能はオン/オフするたびに SteamVR を再起動しないと反映されません。
 > この機能がオフの場合、その場歩行およびコントローラー位置の置換機能は使用できません。

### 15. その場歩行機能編集エリア {#vr_walk}
この機能を使うには、機能スイッチ、つまり上の「その場歩行 & 位置置換」機能スイッチをオンにする必要があります。この機能の働きは、その場で歩行する際にコントローラーのスティック入力をハイジャックし（左手スティックか右手スティックかを自分で選択できます）、その場で足踏みする形でスティック入力を擬似的に生成し、その場での足踏みによってゲーム内のキャラクターを歩かせることです。この機能はスティック操作で歩行する際のめまいを軽減できます（脳をある程度欺く効果があります）。足踏み中はデフォルトで真っ直ぐ前へ進みますが、対応するスティックで進行方向を制御でき、例えば後退も可能です。足踏みの速度は歩行倍率で調整でき、また自身の足踏みの角速度も直接前進速度に影響します。
 > デフォルトでは、その場足踏み機能をオンにすると対応するコントローラーのスティック機能が無効になります。ただし、足踏みが検出されていない時にスティック機能を復活させるスイッチを追加しています。ただし、めまいを起こしやすくなる可能性があります。

### 16. 腕のヨー角キャリブレーション {#vr_armyaw}
 オンにすると、腕のノードが有効になっている場合、ヨーキャリブレーションを実行したときに腕のヨー角も同時に補正されます。ヨーキャリブレーション中は、腕を左右対称に配置し、脇に自然に沿わせる（胸部と約 10〜25 度の角度を保つ）ことをお勧めします。補正結果を感じながら腕の位置を調整してください。

### 17. コントローラー位置を置換 {#vr_replace}
 この機能を使うには、機能スイッチ、つまり上の「その場歩行 & 位置置換」機能スイッチをオンにする必要があります。オンにした後、両手の出力ノードを同時に有効にすると、rebocap トラッカーのポイントがハンドコントローラーの出力ポイントに上書きされます。この過程では、ハンドコントローラーが接続されたままである必要があります。この機能の中心的な働きは、ハンドコントローラーが HMD の視界の死角にあるときの位置ロストを解消することです。
 > 注意：一部のハンドコントローラーでは、レイの角度とコントローラーの向きが一致しません。その場合は `data/replace_controller_angle.txt` ファイルを変更してコントローラーの補正角度を設定してください。例えば `pico` のハンドコントローラーは 25 に変更する必要があります（前方へ 25 度回転させる補正）。Tpose のときのコントローラーの向きを参考に調整でき、変更するたびにこの機能のボタンを一度オフ/オンすると反映されます。

### 18. 胸部ダブルタップ（詳細機能） {#vr_tap_chest}
 オンにすると、胸部センサーをダブルタップしてヨーキャリブレーション機能をトリガーできます。

 注意：ダブルタップとはセンサーを叩くことであり、センサーのボタンをダブルクリックすることではありません！ボタンを誤って押さないでください！叩く間隔は最長 0.45 秒、最短 0.2 秒で、ある程度の力で叩く必要があります。また、就寝中に誤作動する可能性があるため、オフにすることをお勧めします。

### 19. 腰部ダブルタップ（詳細機能） {#vr_tap_waist}
 使い方は胸部ダブルタップと同じで、ダブルタップすると動作キャリブレーション機能をトリガーします。

### VR 自動身長 {#vr_auto_height}
スケルトン部分に移行済みで、デフォルトでオンになっています。ここでの自動身長は、ヘッドセットの高さから個人の身長を推測する機能です。ただし、ヘッドセットの身長測定は周囲の環境の影響を受けやすく、ヘッドセットの測定精度にも依存します。現在の身長計算方式は：`height = headset * 1.05`。

つまり、キャリブレーション時に頭を下げたり上げたりすると身長測定に影響します。通常は、なるべく身長測定の誤差を ±3cm 以内に収めるのがよいです。誤差が大きい場合は、ヘッドセットと床の距離をキャリブレーションすることを検討してください。

:::danger 測定誤差について

高さの測定誤差が大きい場合、rebocap デバイスとは一切関係がなく、rebocap ソフトウェア自体とも一切関係がありません。rebocap はヘッドセットの高さを読み取り、1.05 の係数を掛けて身長を推測しているだけです。誤差が大きい場合、一般的にはスタンドアロン機の高さ測定誤差が原因です！！！

スタンドアロン機の測定誤差は、通常は地面の高さをキャリブレーションすることで解決できます。それでも大きな誤差がある場合は、周囲の環境の影響が考えられます（スタンドアロン機の測定は主にカメラが捉えた環境に基づいて行われます）。部屋の中でも比較的開けた場所を見つけると緩和される場合があります。

:::

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="すべて展開" data-collapse-label="折りたたむ（項目ごとに表示）" aria-expanded="false">すべて展開</button></div>

<div class="rb-clear"></div>

:::info 本バージョン（V02 Beta03.4.1）の既知の差異
以下のコントロールは本バージョンのソフトウェアに既に存在しますが、このページではまだ個別に詳述していません。今後追加します：

* VR パネル上部に「高フレームレートモード」と「フレームレート制御」（180 FPS を選択可能）が追加されました。
* VR パネル下部の「タップ割り当て」と「タップルールを管理」は、本文の第 18、19 条のダブルタップ機能に対応しており、ここで割り当て済みのタップ動作を確認・調整できます。
:::

<br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>