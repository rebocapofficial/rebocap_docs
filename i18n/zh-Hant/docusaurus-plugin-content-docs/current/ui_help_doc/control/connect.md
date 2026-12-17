---
sidebar_position: 1
title: "連接"
---

本頁說明「連接」分頁下的四個面板：**狀態**、**通用校準**、**PC**、**VR**。第三欄會隨動捕模式顯示為 `PC` 或 `SteamVR`。

**怎麼用這一頁：**點擊每個面板的**功能列表**查看對應說明；也可以點該面板末尾的「全部展開」一次看完。每個面板右上角的 `↻` 用於把本面板參數恢復預設，`?` 用於開啟當前面板對應的幫助文件。面板示意圖裡的按鈕會隨裝置狀態變化，實際以軟體為準。

:::info 適用版本
本頁對應 **Rebocap V02 Beta03.4.1**（2026-12）。與 V01 及更早版本不一致的地方，會在對應開關處單獨說明。
:::

| 面板 | 用途 |
| :--- | :--- |
| 狀態 | 連接接收器、查看連接狀態、切換動捕模式 |
| 通用校準 | 動作校準，以及校準時的關鍵參數 |
| PC | 通用 PC 動捕的參數與控制 |
| VR | SteamVR 動捕的參數與控制 |

<a id="status"></a>

## 狀態面板

<p class="rb-grid-lead">8 個控制項 · 點功能列表查看對應說明</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="狀態面板示意圖">
<div class="rb-ui-head">
<span class="rb-ui-title">狀態</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="開啟幫助文件">?</span></span>
</div>
<div class="rb-ui-status"><span class="rb-ui-pill">已連接</span></div>
<div class="rb-ui-btn rb-ui-btn-disabled">連接</div>
<div class="rb-ui-btn">關機</div>
<div class="rb-ui-sub">動捕模式</div>
<div class="rb-ui-seg"><span>PC</span><span class="is-on">VR</span></div>
<div class="rb-ui-row"><span>日誌視窗</span><span class="rb-ui-row-end"><span class="rb-ui-trash" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg></span><span class="rb-ui-switch"><input id="rbui-st-log" type="checkbox" disabled aria-label="日誌視窗"><label class="rb-ui-switch-ui" for="rbui-st-log"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>高級設定</span><span class="rb-ui-switch"><input id="rbui-st-adv" type="checkbox" checked disabled aria-label="高級設定"><label class="rb-ui-switch-ui" for="rbui-st-adv"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-btn">載入設定</div>
<div class="rb-ui-btn">匯出設定</div>
<div class="rb-ui-btn">恢復預設</div>
<div class="rb-ui-help">幫助文件</div>
</div>
<p class="rb-ui-hint">示意圖：介面狀態以軟體為準。</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#st_state">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">狀態顯示</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>綠色 = 已連接</span>
  </span>
</a>
<a class="rb-feature" href="#st_connect">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 7V3M15 7V3"></path><path d="M7 7h10v4a5 5 0 0 1-10 0z"></path><path d="M12 16v4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">連接按鈕</span>
    <span class="rb-feature-state">灰 / 白兩種狀態</span>
  </span>
</a>
<a class="rb-feature" href="#st_power">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"></path><path d="M6.5 6.5a8 8 0 1 0 11 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">關機按鈕</span>
    <span class="rb-feature-state">全部關機</span>
  </span>
</a>
<a class="rb-feature" href="#st_mode">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="7" width="8" height="10" rx="2"></rect><rect x="13" y="7" width="8" height="10" rx="2"></rect></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">動捕模式</span>
    <span class="rb-feature-state">VR 連不上會自動回 PC</span>
  </span>
</a>
<a class="rb-feature" href="#st_log">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">日誌視窗</span>
    <span class="rb-feature-state">預設關閉</span>
  </span>
</a>
<a class="rb-feature" href="#st_help">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-.9.7-1.7 1.2-1.7 2.4"></path><circle cx="12" cy="17" r=".8"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">幫助文件</span>
    <span class="rb-feature-state">每個面板都有</span>
  </span>
</a>
<a class="rb-feature" href="#st_advanced">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="15" cy="7" r="2"></circle><circle cx="10" cy="17" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">高級設定</span>
    <span class="rb-feature-state">高級功能入口</span>
  </span>
</a>
<a class="rb-feature" href="#st_config">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16v12H4z"></path><path d="M4 7l3-3h10l3 3"></path><path d="M9 12h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">載入 / 匯出 / 恢復預設</span>
    <span class="rb-feature-state">高級操作</span>
  </span>
</a>
</div>
</div>

### 1. 狀態顯示 {#st_state}

指示連接狀態，圖示綠色則代表已連接。

### 2. 連接按鈕 {#st_connect}

字體為灰色則表示無法連接，說明接收器沒有插入；字體為白色則可連接。如果遇到連接問題，[請查看這裡](../../tutorial/connect_and_use#how_to_solve_cannot_connect)。

### 3. 關機按鈕 {#st_power}

點擊全部關機。如果想針對某個感測器關機，可以開啟該感測器的詳情進行關機（[查看這裡](../info#close_single_tracker)），或者直接放到充電盒中關機（[查看這裡](../../tutorial/hardware_check#hardware_button_instroction)）。

### 4. 動捕模式切換 {#st_mode}

只有用到 SteamVR 的使用者才需要切換為 VR 場景使用；如果是普通場景，例如錄製動畫、非 VR 場景直播，切換到 PC 模式即可。

注意：切換到 VR 模式後如果 VR 未連接，會自動切回 PC 模式。

VR 無法連接[請查看這裡](../../third_party_software_access/steamvr/README.md#vr_cannot_connect)。

### 5. 日誌開關 {#st_log}

3D 預覽模式下，開關可用，預設不顯示日誌，右側圖示用於清除日誌。如果把 [3D 預覽關閉](../view#how_to_close_3d_preview)，日誌會預設顯示且不可關閉。

### 6. 幫助文件按鈕 {#st_help}

點擊開啟當前面板對應的幫助文件。

### 7. 高級設定開關 {#st_advanced}

開啟以後，所有高級功能都會顯示，包括：設定的匯出與載入操作、腳底替換為肩膀、兩次拍打感測器的功能、在 `PC` 端輸出 SteamVR 虛擬追蹤器的能力、通訊頻道修改、發射訊號強度、抗磁強度修改等。**使用這些功能前，請務必閱讀相關幫助文件！**

### 8. 載入 / 匯出 / 恢復預設 {#st_config}

- **載入設定**：讀取之前匯出的設定檔案。
- **匯出設定**：把目前所有設定儲存成檔案。
- **恢復預設**：把所有設定恢復為預設值。

這幾項屬於高級操作，使用前建議先匯出備份目前設定。

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="全部展開" data-collapse-label="收合，按項查看" aria-expanded="false">全部展開</button></div>

<div class="rb-clear"></div>

<a id="calibrate"></a>

## 通用校準面板

<p class="rb-grid-lead">9 個控制項 · 點卡片跳至對應說明</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="通用校準面板示意圖（可點擊）">
<div class="rb-ui-head">
<span class="rb-ui-title">通用校準</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="恢復本面板預設值">↻</span><span class="rb-ui-act" title="開啟幫助文件">?</span></span>
</div>
<div class="rb-ui-btn">校準</div>
<div class="rb-ui-btn">進階校準</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-speed">
<label class="rb-ui-group-head" for="rbui-speed">校準速度配置</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-param"><span>自適應校準</span><span class="rb-ui-switch"><input id="rbui-autocal" type="checkbox" checked disabled aria-label="自適應校準"><label class="rb-ui-switch-ui" for="rbui-autocal"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>首次動作等待</span><span class="rb-ui-value">2.0 s</span></div>
<div class="rb-ui-param"><span>後續動作等待</span><span class="rb-ui-value">1.0 s</span></div>
<div class="rb-ui-param"><span>靜止判定時長</span><span class="rb-ui-value">0.50 s</span></div>
<div class="rb-ui-param"><span>靜止角度閾值</span><span class="rb-ui-value">8°</span></div>
</div>
</div>
</div>
<div class="rb-ui-cells">
<div class="rb-ui-cell"><span class="rb-ui-label">地磁輔助</span><span class="rb-ui-switch"><input id="rbui-geo" type="checkbox" checked disabled aria-label="地磁輔助"><label class="rb-ui-switch-ui" for="rbui-geo"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">抗磁模式</span><span class="rb-ui-switch"><input id="rbui-antimag" type="checkbox" disabled aria-label="抗磁模式"><label class="rb-ui-switch-ui" for="rbui-antimag"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">運動平滑</span><span class="rb-ui-switch"><input id="rbui-smooth" type="checkbox" checked disabled aria-label="運動平滑"><label class="rb-ui-switch-ui" for="rbui-smooth"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">對稱校準</span><span class="rb-ui-switch"><input id="rbui-sym" type="checkbox" checked disabled aria-label="對稱校準"><label class="rb-ui-switch-ui" for="rbui-sym"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-advanced">
<label class="rb-ui-group-head" for="rbui-advanced">高級設定</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-row"><span>地面 IK</span><span class="rb-ui-switch"><input id="rbui-ground" type="checkbox" checked disabled aria-label="地面 IK"><label class="rb-ui-switch-ui" for="rbui-ground"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>語音與準備時間並行</span><span class="rb-ui-switch"><input id="rbui-voice" type="checkbox" disabled aria-label="語音與準備時間並行"><label class="rb-ui-switch-ui" for="rbui-voice"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>準備時間</span><span class="rb-ui-value">4 s</span></div>
<div class="rb-ui-row"><span>忽略校準快取過期時間</span><span class="rb-ui-switch"><input id="rbui-ignore" type="checkbox" disabled aria-label="忽略校準快取過期時間"><label class="rb-ui-switch-ui" for="rbui-ignore"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>清除上次校準快取</span><span class="rb-ui-value">點擊執行</span></div>
<div class="rb-ui-row"><span>腳底 → 肩膀</span><span class="rb-ui-switch"><input id="rbui-shoulder" type="checkbox" disabled aria-label="腳底替換為肩膀"><label class="rb-ui-switch-ui" for="rbui-shoulder"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>配置六軸節點</span><span class="rb-ui-value">點擊展開</span></div>
</div>
</div>
</div>
<div class="rb-ui-help">幫助文件</div>
</div>
<p class="rb-ui-hint">示意圖：開關為預設狀態，摺疊區可點開；實際以軟體為準。</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#cal_btn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">校準</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>每次穿戴後都要做</span>
  </span>
</a>
<a class="rb-feature" href="#cal_adv">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><path d="M12 8v8M8 12h8"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">進階校準</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>按需使用</span>
  </span>
</a>
<a class="rb-feature" href="#cal_speed">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"></path><circle cx="9" cy="8" r="2.2"></circle><circle cx="15" cy="16" r="2.2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">校準速度配置<span class="rb-tag is-new">新增</span></span>
    <span class="rb-feature-state">預設收合 · 可展開</span>
  </span>
</a>
<a class="rb-feature" href="#cal_geo">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 7l7-4 7 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">地磁輔助<span class="rb-tag is-old">V01 稱六軸</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>預設開啟</span>
  </span>
</a>
<a class="rb-feature" href="#cal_antimag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">抗磁模式</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>預設關閉</span>
  </span>
</a>
<a class="rb-feature" href="#cal_smooth">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 12c3-5 6 5 9 0s6 5 9 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">運動平滑<span class="rb-tag is-old">舊稱濾波</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>預設開啟</span>
  </span>
</a>
<a class="rb-feature" href="#cal_sym">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">對稱校準</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>預設開啟</span>
  </span>
</a>
<a class="rb-feature" href="#cal_more">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">高級設定摺疊區<span class="rb-tag is-new">新增 4 項</span></span>
    <span class="rb-feature-state">預設收合</span>
  </span>
</a>
<a class="rb-feature" href="#cal_reset">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6"></path><path d="M20 4v5h-5"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">重置與幫助</span>
    <span class="rb-feature-state">面板通用</span>
  </span>
</a>
</div>
</div>

### 1. 校準 {#cal_btn}

通用校準需要依序擺出三個姿態：A-Pose、S-Pose、T-Pose，為全身建立朝向基準。每次穿戴完成、更換場地後都需要重新校準；動作要領與校準細節[請查看這裡](../../tutorial/connect_and_use#pose_calibration)。

校準過程中，軟體會用語音與進度提示引導你切換姿態。聽到提示後保持下一個姿態穩定，等它開始採集再自然呼吸，不要大口喘氣或來回調整。

如果校準失敗，可能是以下原因：

* 佩戴不符合佩戴模式，[請查看這裡](../../tutorial/instroction_for_straps#follow_mode)
* 誤觸替換點位，[請查看這裡](../remap#tracker_replace)
* USB 驅動問題導致，[請查看這裡](../../tutorial/connect_and_use#how_to_solve_cannot_connect)

### 2. 進階校準 {#cal_adv}

相較於校準按鈕，這裡新增了 B-Pose，主要用於 頭部、胸部、腰部 節點的航向角校準。其他部分與 `校準` 功能保持一致。

### 3. 校準速度配置 {#cal_speed}

在上方那張示意圖裡展開「校準速度配置」，就能看到這五項。

點擊「校準速度配置」可以展開這一組參數，用來控制校準流程的節奏：每個姿態等多久、什麼狀態才算「站定」。

**自適應校準**（預設開啟）決定採集時機。開啟後，校準不再按固定倒數計時機械式推進，而是由軟體即時判斷你的狀態：姿態擺好、身體大致穩定下來，它就開始採集這個姿態的資料；如果你還在調整、身體持續晃動，介面會停留在等待狀態，並發出「嗶」的提示音，直到你站穩為止。這樣既不會在你還沒擺好時搶跑，也不會讓你站好了還在空等。

在自適應校準之外，還可以手動控制校準節奏：

| 參數 | 預設值 | 作用 | 什麼時候調整 |
| :--- | :--- | :--- | :--- |
| 自適應校準 | 開啟 | 由軟體判斷你是否站穩，站穩即採集，沒站穩繼續等待 | 一般保持開啟 |
| 首次動作等待 | 2.0 s | 第一個姿態開始前的準備時間 | 穿戴慢、需要找位置時調大 |
| 後續動作等待 | 1.0 s | 第二、第三個姿態切換前的準備時間 | 動作熟練時可以調小 |
| 靜止判定時長 | 0.50 s | 需要連續保持靜止多久，才判定為「已站定」 | 總被判定「還在動」時可以調小 |
| 靜止角度閾值 | 8° | 允許的姿態晃動幅度，超過就認為還在移動 | 輕微晃動就失敗時可以調大 |

如果校準反覆卡在「等待站定」，先增大靜止角度閾值，再考慮縮短靜止判定時長；這兩項比重新穿一遍綁帶省事得多。

### 4. 地磁輔助（V01 及更早版本稱「六軸模式」） {#cal_geo}

**地磁輔助**決定航向角是否使用磁力計修正：

* **開啟**（預設）：使用磁力計修正航向，長時間使用也不會漂移，但效果受周圍磁場影響。
* **關閉**：即舊版所說的**六軸模式**，不使用磁力計，因此完全不受磁場干擾；代價是陀螺儀會緩慢漂移，表現為長時間使用後航向角偏移。

:::note 從舊版本升級的使用者
在 V01 及更早版本的軟體裡，這個開關叫「六軸模式」，而且邏輯相反——那時「開啟六軸模式」表示**不使用**磁力計。V02 改名為「地磁輔助」並預設開啟：想回到以前的六軸模式，請把「地磁輔助」**關閉**。
:::

#### 航向角偏移（航向角歪了）具體表現 {#head_angle_slant_behavior}

* 站立的時候歪了，例如胸部，就是自旋轉
* 前傾的時候歪了的表現是，你向著正前方彎腰，結果是向著側前方彎腰
* 躺著的時候，例如腿部保持與身體成一直線，那麼歪了就是你的腿與身體有個水平夾角，例如雙腿都向右歪了。

磁場環境鑑定，[請查看這裡](../../QA/magnet)

### 5. 抗磁模式 {#cal_antimag}

- 對於磁場環境存在個別點位較差的情況，可以開啟抗磁模式
- 如果希望感測器在身體小幅度晃動時跟隨更快，可以開啟抗磁模式
  > 例如在左右晃動的情況下，抗磁模式相比非抗磁模式會跟隨更快；非抗磁模式在小幅度晃動下跟隨較慢，但大幅度下影響不大。

:::info 什麼時候關閉抗磁模式

* 對於大幅度跳舞的使用者，建議關閉抗磁模式，並且也不建議使用六軸模式；跳舞使用者建議在磁場良好的環境中進行。

&emsp;&emsp;&emsp;&emsp;當然未來我們也可能會推出專業版感測器，陀螺儀性能更優，可能具備大幅度跳舞模式，不使用磁力計，敬請期待
* 如果整體磁場都很混亂，例如附近有變壓器，或者房間有大喇叭且磁場輻射範圍廣，或者在鐵製彈簧床上使用，那麼建議開啟六軸模式（即關閉地磁輔助）。

:::

抗磁開關由追蹤器記憶，也就是每次開啟與關閉會將結果儲存在追蹤器中，而不是儲存於軟體設定中。

### 6. 運動平滑（舊版稱「濾波」） {#cal_smooth}

用於平滑動作抖動，一般情況下建議開啟；如果發現某個部位抖動還是比較大，檢查如下：

* 先檢查穿戴是否導致抖動，例如追蹤器懸空
* 檢查抗磁等級，一般建議設定為 12；如果發生抖動，請調回 12 再測試，調整方式[請查看這裡](config#update_reject_mag_and_strenth)

### 7. 對稱校準 {#cal_sym}

這裡的開關只在校準時刻生效，主要用於消除磁場航向角測量誤差（磁場航向角測量是根據校準動作來測量，校準動作存在誤差，而且磁場本身存在抖動，因此測量也會存在誤差），一般建議開啟【六軸模式會自動關閉】。具體作用是，校準的時候，在同一水平位置下，會對左右兩個追蹤器的航向角取平均值；例如左上腿目前站立方向測得航向角為 10 度，右上腿測得 20 度，則會採用 15 度平均值。

只有左右雙腿在同一水平高度下、磁場航向差異較大時，才需要關閉；一般如果同一高度下磁場差異較大，說明磁場環境較差，建議使用六軸。

關於磁場環境鑑定，[請查看這裡](../../QA/magnet)

### 8. 高級設定摺疊區 {#cal_more}

在上方那張示意圖裡展開「高級設定」，可以看到這一組（預設收合）。

點擊面板底部中間的 `⌄` 展開。這一組是 V02 新增或收納進來的高級項目，預設收合，一般使用者不需要改動。

* **地面 IK**：用於調節雙腳不平衡問題，例如坐下後，雙腳一隻腳在地面、另一隻腳離地面 2 cm 高，同時可以緩解雙腳切換過程中上下震盪的問題。
* **語音與準備時間並行**：讓語音提示與準備時間同時進行，預設關閉。
* **準備時間**：校準開始前的準備時長，預設 4 s。
* **忽略校準快取過期時間**：不再驗證上一次校準快取是否過期。
* **清除上次校準快取**：清除上一次校準留下的快取資料。校準反覆異常、又確認佩戴與磁場都沒問題時，可以先清除一次快取再校準。
* **腳底 --> 肩膀**：高級功能，開啟後，腳底會自動替換為肩膀，左腳對應左肩，右腳對應右肩。開啟後，需要開啟 `AI Engine`。
* **配置六軸節點**：點開後可指定哪些點位開啟六軸功能。預設全部開啟，取消勾選的點位使用非六軸模式。

### 9. 重置與幫助 {#cal_reset}

面板右上角的兩枚圖示：`↻` 把本面板的參數重置為預設值，`?` 開啟當前面板的幫助文件。後續面板的這兩枚圖示功能相同，不再重複說明。

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="全部展開" data-collapse-label="收合，按項查看" aria-expanded="false">全部展開</button></div>

<div class="rb-clear"></div>

<a id="cal_pc_panel"></a>

## PC 面板

<p class="rb-grid-lead">8 個控制項 · 點功能列表查看對應說明</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="PC 面板示意圖">
<div class="rb-ui-head">
<span class="rb-ui-title">PC</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="恢復本面板預設值">↻</span><span class="rb-ui-act" title="開啟幫助文件">?</span></span>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>幀緩衝</span><span class="rb-ui-switch"><input id="rbui-pc-buf" type="checkbox" checked disabled aria-label="幀緩衝"><label class="rb-ui-switch-ui" for="rbui-pc-buf"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>左右鏡像</span><span class="rb-ui-switch"><input id="rbui-pc-mir" type="checkbox" checked disabled aria-label="左右鏡像"><label class="rb-ui-switch-ui" for="rbui-pc-mir"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>AI 引擎</span><span class="rb-ui-row-end"><span class="rb-ui-select">with_foot</span><span class="rb-ui-switch"><input id="rbui-pc-ai" type="checkbox" checked disabled aria-label="AI 引擎"><label class="rb-ui-switch-ui" for="rbui-pc-ai"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>重置原點</span><span class="rb-ui-row-end"><span class="rb-ui-muted">自動重置間隔</span><span class="rb-ui-value">0</span><span class="rb-ui-muted">min</span></span></div>
<div class="rb-ui-row"><span>航向回正</span><span class="rb-ui-row-end"><span class="rb-ui-muted">跳過等待</span><span class="rb-ui-switch"><input id="rbui-pc-skip" type="checkbox" disabled aria-label="跳過等待"><label class="rb-ui-switch-ui" for="rbui-pc-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>鎖定位移</span><span class="rb-ui-switch"><input id="rbui-pc-lockx" type="checkbox" disabled aria-label="鎖定位移"><label class="rb-ui-switch-ui" for="rbui-pc-lockx"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>鎖定高度</span><span class="rb-ui-switch"><input id="rbui-pc-locky" type="checkbox" disabled aria-label="鎖定高度"><label class="rb-ui-switch-ui" for="rbui-pc-locky"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>位置偏移(m)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span></span></div>
<div class="rb-ui-row"><span>航向角(°)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">姿態凍結</span><span class="rb-ui-switch"><input id="rbui-pc-freeze" type="checkbox" disabled aria-label="姿態凍結"><label class="rb-ui-switch-ui" for="rbui-pc-freeze"><span class="rb-ui-knob"></span></label></span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>VMC 輸出</span><span class="rb-ui-row-end"><span class="rb-ui-muted">VMC 埠號</span><span class="rb-ui-value">39539</span><span class="rb-ui-switch"><input id="rbui-pc-vmc" type="checkbox" checked disabled aria-label="VMC 輸出"><label class="rb-ui-switch-ui" for="rbui-pc-vmc"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>VMC 縮放</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:60%"></span><span class="rb-ui-slider-knob" style="left:60%"></span></span><span class="rb-ui-value">1.000</span></div>
<div class="rb-ui-row"><span>VR 輸出</span><span class="rb-ui-switch"><input id="rbui-pc-vrout" type="checkbox" disabled aria-label="VR 輸出"><label class="rb-ui-switch-ui" for="rbui-pc-vrout"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-action">開始錄製</div>
<div class="rb-ui-action rb-ui-muted">停止錄製</div>
</div>
<div class="rb-ui-help">幫助文件</div>
</div>
<p class="rb-ui-hint">示意圖：介面狀態以軟體為準。</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#pc_buffer">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16v12H4z"></path><path d="M4 10h16"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">幀緩衝</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>預設開啟</span>
  </span>
</a>
<a class="rb-feature" href="#pc_mirror">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">鏡像模式</span>
    <span class="rb-feature-state">按需開啟</span>
  </span>
</a>
<a class="rb-feature" href="#pc_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"></rect><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">AI 引擎</span>
    <span class="rb-feature-state">with foot / no foot</span>
  </span>
</a>
<a class="rb-feature" href="#pc_transform">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M3 12h18"></path><path d="M12 3l-3 3M12 3l3 3M21 12l-3-3M21 12l-3 3"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">位置 · 朝向 · 姿態</span>
    <span class="rb-feature-state">直播 / 動畫常用</span>
  </span>
</a>
<a class="rb-feature" href="#pc_output">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 12h12"></path><path d="M12 6l6 6-6 6"></path><path d="M20 5v14"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">對外協議輸出</span>
    <span class="rb-feature-state">第三方軟體接入</span>
  </span>
</a>
<a class="rb-feature" href="#pc_record">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">錄製與離線載入</span>
    <span class="rb-feature-state">fbx6 為舊格式</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a4 4 0 0 0-4 4v10a4 4 0 0 0 8 0V7a4 4 0 0 0-4-4z"></path><path d="M9 9h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">雙擊校準 · 胸部</span>
    <span class="rb-feature-state">高級功能</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 3h8v6H8z"></path><path d="M6 15a6 6 0 0 0 12 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">雙擊校準 · 腰部</span>
    <span class="rb-feature-state">高級功能</span>
  </span>
</a>
</div>
</div>

這裡的設定不影響 VR 使用者，VR 使用者可以跳過這裡。

### 1. 幀緩衝 {#pc_buffer}

預設情況下，PC 使用會有兩幀緩衝，約 34 ms。緩衝能增加穩定性，例如漂移可能會更小；對於半身使用的使用者，可以關閉，跟隨會更即時。幀緩衝在 `AI Engine` 開啟後預設不啟用。

### 2. 鏡像模式 {#pc_mirror}

左右鏡像，實況主可能會有需要，就像照鏡子一樣左右相反。

### 3. AI 引擎 {#pc_ai}

> 開啟後，人物整體的位移與腳底接觸由 `AI` 模型判定，而不再使用傳統的演算法與策略判定。

> `PC` 版本的 AI 引擎支援兩種模型：一種是雙腳穿戴感測器的（`with foot`），另一種是雙腳可以不穿戴感測器的（`no foot`）。

> 如果雙腳沒有佩戴感測器卻選擇了 `with foot` 模型，由於該模型需要使用雙腳感測器資料，因此會自動切換到 `no foot`；而 `no foot` 模式也支援雙腳佩戴感測器。

### 4. 位置和朝向以及姿態 {#pc_transform}

- 慣性動捕原點容易發生漂移，可以直接重置原點（也就是最初的位置）。可以自行設定重置間隔，預設 0 分鐘不會自動重置；如果設定為 `n` 分鐘，則每 `n` 分鐘重置一次人物位移。

- 也可以鎖定人物在水平面上的位移，以及垂直方向上的位移，這兩個功能直播使用者通常有需求。

- 可以手動調整人物基準位置以及人物的朝向，預設為原點。動畫或直播使用者可以使用：例如部分實況主房間很小，無法朝向顯示器擺出 `T-Pose`，則可以在完成動作校準後修改人物朝向。

- 位置依序為 `x y z`，採右手座標系，表示全域位移。`x` 正方向指向螢幕右側，`y` 正方向指向空間上方，`z` 正方向由螢幕內側指向外側，最大值 99.9 公尺；角度代表人物朝向。

- 姿態凍結是為實況主開發的，用於固定姿態、處理其他不方便的事務，避免暴露姿態。開啟開關，姿態會定格在開啟開關的瞬間；關閉開關後恢復到目前的即時動捕狀態。

### 5. 對外協議輸出 {#pc_output}

**VMC 輸出**

VMC 協議使用者會用到。如果第三方軟體是透過 VMC 協議接入的，需要開啟 VMC 輸出。

- 關閉以後可以調整埠號，然後再開啟。
- VMC 縮放主要用於適配人物骨架。如果 rebocap 中驅動的人物骨架與目標骨架不一致，會導致滑步、腳底懸空或腳在地板下等現象，可以調整這裡來緩解。但如果你使用的是 VRM 模型，強烈建議上傳 VRM 模型，並將這裡設為 1.0；如果使用其他模型並希望有更好的表現，也建議上傳骨架。骨架可以透過 Blender 插件匯出，具體匯出請查看 [Blender 插件使用](../../plugins/blender#skeleton_export)。

**VR 輸出**（高級功能）

> 開啟後，如果已連接 SteamVR，會自動將虛擬追蹤器輸出到 SteamVR 中。如果需要修改追蹤器輸出節點，請暫時切換到 `VR` 面板，修改 VR 輸出設定，然後再切換回來。這裡輸出的是目前虛擬骨骼上追蹤點的位置，不受頭顯干擾。

> 這裡是社群提供的無頭顯在 SteamVR 使用說明，官方不承擔任何後果，僅供參考，僅有中文，其他語言版本請自行使用瀏覽器翻譯功能：https://forum.rebocap.site/t/vmt-rebocap/240

### 6. 錄製和離線載入功能 {#pc_record}

**錄製功能**

> 基本使用步驟是：開始錄製 → 結束錄製 → 動作匯出。這裡可以匯出 3 種類型：fbx、bvh、dae 格式。未來考慮支援 `MMD` 動畫。

> 其中，fbx6 是傳統 fbx 格式，許多最新的軟體不支援傳統 fbx 格式。

> 匯出的 FBX 骨架與 `Mixamo` 相容，可以直接匯入 `Blender` 以及其他 3D 軟體中。根動畫與增加 `T-Pose` 為可選項：預設動捕移動的是骨盆節點，如果是根動畫，移動的是根節點。另外，如果希望動畫開頭是 `T-Pose` 預設姿態，可以開啟此選項。

> 如果你需要使用 FBX 製作動畫，請注意，一定要使用旋轉資訊，而不是匯出 FBX 的骨骼絕對方向。後續我們會邀請社群成員錄製動捕資料製作動畫的影片。

<span id="offline-playback" class="legacy-anchor-alias" aria-hidden="true"></span>

**離線載入**

> 用途：用於離線載入與播放匯出的 `.rebo_anim` 原始記錄資料。

> 用法：點擊離線載入，選擇原始記錄資料檔案，即可開始自動播放動畫，並且與線上模式一致。可以在載入以前修改使用者骨架，選擇是否使用 `IK`、是否使用 `AI Engine` 等，而且動捕參數修改會即時生效。

> 播放速度可調整，但是會改變 SDK 輸出幀率，目前沒有取樣與插值策略。可以暫停播放、開始播放、循環播放等。播放完畢後，播放狀態控制按鈕不會修改文字狀態，需要再次播放時，連續點擊兩次播放控制按鈕即可。

> 錄製動畫的幀率為 60 幀，因此可以根據時間計算目標幀號。例如希望跳轉到 10.5 秒，則可以跳轉到 630 幀，修改幀號後會立即跳轉。

:::info 使用官方預設資料說明

如果使用者想了解是否能夠支援自身的軟體，或者想了解效果，都可以使用離線功能。目前階段的離線資料是一支舞蹈影片，建議提前上傳骨架，修改為 `AI Engine`，使用 `with foot` 模式，並開啟 `Ground IK`。

由於錄製資料時，動捕人員將腰部感測器佩戴在腹部，而非胯部，因此建議將動捕參數中 `IK` 參數裡的腰部靈活性修改為 1.3，IK 權重建議設定為 1.4，腿部彎曲修改為 3.5 附近。

:::

### 7. 雙擊校準-胸部 {#pc_tap_chest}

開啟後，雙擊感測器可以實現觸發功能，胸部雙擊用於重置原點。

注意：雙擊指的是拍打感測器，而不是雙擊感測器的按鈕！不要誤觸按鈕！拍打間隔最長 0.45 秒，最短 0.2 秒，需要一定力度拍打。

### 8. 雙擊校準-腰部 {#pc_tap_waist}

開啟後，雙擊感測器可以實現觸發功能：胸部雙擊用於重置原點，腰部雙擊用於觸發動作校準功能。

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="全部展開" data-collapse-label="收合，按項查看" aria-expanded="false">全部展開</button></div>

<div class="rb-clear"></div>

<a id="vr_pannel"></a>

## VR 面板

<p class="rb-grid-lead">20 個控制項 · 點功能列表查看對應說明</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="VR 面板示意圖">
<div class="rb-ui-head">
<span class="rb-ui-title">SteamVR</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="恢復本面板預設值">↻</span><span class="rb-ui-act" title="開啟幫助文件">?</span></span>
</div>
<div class="rb-ui-row"><span class="rb-ui-action-grow">航向回正</span><span class="rb-ui-row-end"><span class="rb-ui-muted">跳過等待</span><span class="rb-ui-switch"><input id="rbui-vr-skip" type="checkbox" checked disabled aria-label="跳過等待"><label class="rb-ui-switch-ui" for="rbui-vr-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>高幀率模式</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-fps" type="checkbox" checked disabled aria-label="高幀率模式"><label class="rb-ui-switch-ui" for="rbui-vr-fps"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">幀率控制</span><span class="rb-ui-select">180 FPS</span></span></div>
<div class="rb-ui-row"><span>頭顯位置與角度</span><span class="rb-ui-row-end"><span class="rb-ui-muted">100.0 0.0 0.0 (CM)</span><span class="rb-ui-value">0°</span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>防止腳滑</span><span class="rb-ui-switch"><input id="rbui-vr-antislip" type="checkbox" disabled aria-label="防止腳滑"><label class="rb-ui-switch-ui" for="rbui-vr-antislip"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>地面碰撞 IK</span><span class="rb-ui-switch"><input id="rbui-vr-ground" type="checkbox" checked disabled aria-label="地面碰撞 IK"><label class="rb-ui-switch-ui" for="rbui-vr-ground"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>自動回正</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-recenter" type="checkbox" disabled aria-label="自動回正"><label class="rb-ui-switch-ui" for="rbui-vr-recenter"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">回正閾值</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:55%"></span><span class="rb-ui-slider-knob" style="left:55%"></span></span><span class="rb-ui-value">40</span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>配置 SteamVR 輸出節點</span><span class="rb-ui-row-end"><span class="rb-ui-select">點擊展開查看</span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>關機自動隱藏</span><span class="rb-ui-switch"><input id="rbui-vr-autohide" type="checkbox" disabled aria-label="關機自動隱藏"><label class="rb-ui-switch-ui" for="rbui-vr-autohide"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>腿部節點合併</span><span class="rb-ui-switch"><input id="rbui-vr-legmerge" type="checkbox" disabled aria-label="腿部節點合併"><label class="rb-ui-switch-ui" for="rbui-vr-legmerge"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>定位診斷</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-diag" type="checkbox" disabled aria-label="定位診斷"><label class="rb-ui-switch-ui" for="rbui-vr-diag"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">距離</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:40%"></span><span class="rb-ui-slider-knob" style="left:40%"></span></span><span class="rb-ui-value">100</span></span></div>
</div>
<div class="rb-ui-row"><span>虛擬地面高度</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">cm</span></span></div>
<div class="rb-ui-row"><span>AI 引擎</span><span class="rb-ui-switch"><input id="rbui-vr-ai" type="checkbox" checked disabled aria-label="AI 引擎"><label class="rb-ui-switch-ui" for="rbui-vr-ai"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-sub rb-ui-sub-left">敲擊分配</div>
<div class="rb-ui-tap">
<span class="rb-ui-tap-item"><b>7 胸部</b><em>VR · 航向回正</em></span>
<span class="rb-ui-tap-item"><b>0 腰部</b><em>VR · 動作校準</em></span>
</div>
<div class="rb-ui-action">管理敲擊規則</div>
<div class="rb-ui-help">幫助文件</div>
</div>
<p class="rb-ui-hint">示意圖：介面狀態以軟體為準。</p>
</div>
<div class="rb-feature-grid cols-2">
<a class="rb-feature" href="#vr_conn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">SteamVR 連接狀態</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>連接成功＝綠</span>
  </span>
</a>
<a class="rb-feature" href="#vr_yaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">航向回正</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>漂了就回正</span>
  </span>
</a>
<a class="rb-feature" href="#vr_hmd">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">頭顯位置資訊</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>單位 cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_antislip">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">防止腳滑</span>
    <span class="rb-feature-state">非激烈舞蹈推薦</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ground">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">地面碰撞 IK</span>
    <span class="rb-feature-state">修正雙腳不平衡</span>
  </span>
</a>
<a class="rb-feature" href="#vr_recenter">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">自動回正</span>
    <span class="rb-feature-state">靜止約 1 秒觸發</span>
  </span>
</a>
<a class="rb-feature" href="#vr_follow">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">胸 / 腰跟隨頭顯</span>
    <span class="rb-feature-state">按需開啟</span>
  </span>
</a>
<a class="rb-feature" href="#vr_vtracker">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">虛擬點位</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>按需配置</span>
  </span>
</a>
<a class="rb-feature" href="#vr_autohide">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">關機自動隱藏</span>
    <span class="rb-feature-state">按需開啟</span>
  </span>
</a>
<a class="rb-feature" href="#vr_legmerge">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">腿部節點合併</span>
    <span class="rb-feature-state">VRC 推薦位</span>
  </span>
</a>
<a class="rb-feature" href="#vr_diag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">定位診斷</span>
    <span class="rb-feature-state">輔助排查</span>
  </span>
</a>
<a class="rb-feature" href="#vr_floor">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">虛擬地面高度</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>預設 0 cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">AI 引擎</span>
    <span class="rb-feature-state">支援 5 點動捕</span>
  </span>
</a>
<a class="rb-feature" href="#vr_loco">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">原地行走 & 替換位置</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>總開關</span>
  </span>
</a>
<a class="rb-feature" href="#vr_walk">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">原地行走設定</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>需先開總開關</span>
  </span>
</a>
<a class="rb-feature" href="#vr_armyaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">校準手臂航向角</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>按需開啟</span>
  </span>
</a>
<a class="rb-feature" href="#vr_replace">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">替換控制器位置</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>需先開總開關</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">胸部雙擊</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>高級功能</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">腰部雙擊</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>高級功能</span>
  </span>
</a>
<a class="rb-feature" href="#vr_auto_height">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">VR 自動身高</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>預設開啟</span>
  </span>
</a>
</div>
</div>

### 1. SteamVR 連接狀態指示 {#vr_conn}
如果連接成功，則為綠色；否則代表沒有連接，無法連接[請查看這裡](../../third_party_software_access/steamvr/README.md#vr_cannot_connect)

### 2. 航向回正 {#vr_yaw}
航向回正時，全身務必保持側邊沒有角度，只能繞著人體側邊軸向旋轉。例如站立時保持 A-Pose，坐下時膝蓋指向正前方，躺下時人的身體呈一直線。**手臂航向校準由獨立的「校準手臂航向角」開關控制**，開啟該開關且手臂輸出節點已開啟時，航向校準會同時校正手臂的航向角。

這裡的功能主要用於航向歪了之後的校準，航向歪了的表現見[這裡](#head_angle_slant_behavior)，如果校準後仍發現歪斜，請考慮以下三個因素：
   * 綁帶本身歪了
   * **位於一體機安全邊界或者超出安全邊界**，可以擴大安全邊界或關閉安全邊界，優先擴大安全邊界。
   * 使用類似 vrc toolkit 修改了航向角，需要重置為 0

這裡的快速跳過開關，主要用於縮短航向校準時間；未開啟的情況下，會給出時間預留提示，開啟以後則不會預留提示時間。

### 3. 頭顯位置資訊 {#vr_hmd}
這裡會顯示頭顯位置，單位是 CM，第二個資料是高度，最右側是頭顯本身的俯仰角。

### 4. 防止腳滑 {#vr_antislip}
關閉防止腳滑時，身體點位驅動完全依照頭顯的位置，不會有腳底固定在地面。因此在預設模式下，一定會出現腳滑現象，身體骨骼與現實保持一致可以稍微緩解。

另外，當人物的腳底高度大於約 20 cm，內部計算也會自動切換到預設模式。開啟防止腳滑後，腳底會強制黏住地板，非快速動作下表現更自然，一般推薦非激烈舞蹈使用。

### 5. 地面碰撞 IK {#vr_ground}
> 用於調節雙腳不平衡問題，例如坐下後，雙腳一隻腳在地面、另一隻腳離地面 2 cm 高，同時可以緩解雙腳切換過程中上下震盪的問題

### 6. 自動回正功能 {#vr_recenter}
這裡的自動回正，是使用者在全身靜止約 1 秒時會觸發自動回正。回正閾值指的是目前姿態與跟隨模式（也就是完全依照頭顯定位）姿態下，虛擬追蹤器的距離；當有追蹤器的距離大於回正閾值，就會觸發回正。因此如果閾值很低，會頻繁發生回正，看到的現象就是追蹤器時常會發生小幅度瞬間移動。

回正後，追蹤器會立即回到跟隨模式下的位置。因此如果發現回正結果不對，可以切換到跟隨模式查看，可能是航向角本身歪了，或者綁帶本身歪了。

### 7. 胸|腰 跟隨頭顯 {#vr_follow}
 預設情況下，如果防止腳滑開關開啟，那麼所有節點位置會由頭顯與腳底的位置共同決定；這裡的開關開啟以後，胸部和腰部的節點位置只由頭顯的位置決定。

### 8. 虛擬點位 {#vr_vtracker}
 這裡控制要顯示哪些虛擬追蹤器，可以自行配置。例如預設手臂會開啟，可以點擊這裡取消手臂點位。如果開啟 VRC 模式，則會將上腿與下腿的感測器合併，並放置到膝蓋位置；玩家可以根據實際情況選擇是否開啟。開啟 VRC 模式不一定會在 VRC 中表現更好，這裡的選項主要是將虛擬追蹤器放到更符合 VRC IK 計算的點位，但並不代表效果一定會更好；VRC IK 受許多因素影響，例如虛擬骨骼是否與真人一致等。

### 9. 關機自動隱藏 {#vr_autohide}
 把沒有用到的感測器自動隱藏起來。但這裡有一個特殊情況：如果使用腿部節點合併功能，則腳底感測器會豁免隱藏功能。

### 10. 腿部節點合併 {#vr_legmerge}
 將上腿與下腿的虛擬感測器合併到膝蓋關節。這裡也是 VRC 預設推薦的感測器關節點位，但並不代表在 VRC 內部表現效果更好！

### 11. 定位診斷 {#vr_diag}
 功能是輔助判斷追蹤器定位效果。開啟以後，會複製一組新的虛擬追蹤器，位置在自身正前方，距離單位是 cm，距離可以透過滑桿調節。如果要看到虛擬追蹤器，建議切換到 SteamVR 預設場景中查看！第三方軟體如 reborn 或 VRC，非特殊模式下一般看不到虛擬追蹤器。

### 12. 虛擬地面高度 {#vr_floor}
 用於在床上一類高於地面的區域，或低於原地面的區域使用時，調整虛擬地面高度。其他情況也可以根據實際情況設定，例如部分玩家可能會將虛擬地面高度設定到地面以上（3~5 cm）附近，IK 解算空間更大，整體效果會更好一些。

### 13. AI 引擎 {#vr_ai}
 開啟 AI 引擎，可以支援 5 點動捕：腳踝佩戴兩點（建議在腳踝上方約 5 cm 處）、大腿佩戴兩點、腰部佩戴一點，這是最少的點位佩戴要求。其他點位可以自行根據實際情況佩戴；如果不佩戴，則會使用 AI 模型預測腳底與胸部節點的方向。

### 14. 「原地行走 & 替換位置」功能開關 {#vr_loco}
 這兩個功能都是 rebocap 插件採用攔截 SteamVR 內部手柄控制器的方式實現，對於官方串流工具例如 `steam link`、`pico connect` 等沒有影響，但是對於 VD 串流（VirtualDesktop），會導致 VD 串流無法從手柄狀態切換到手指追蹤狀態。此功能每次開啟或關閉，都需要重新啟動 SteamVR 才會生效。
 > 如果此功能關閉，則無法使用 原地行走 以及 替換控制器 位置功能。

### 15. 原地行走功能編輯區 {#vr_walk}
 此功能必須先開啟功能開關，也就是上方的「原地行走 & 替換位置」功能開關。此功能的作用是原地行走時，會攔截控制器的搖桿資料（可以自行選擇左手搖桿或右手搖桿），透過原地踏步的形式模擬產生搖桿資料，從而達到以原地踏步讓遊戲中的人物行走的目的。此功能可以相當程度地緩解使用搖桿控制行走時的暈眩現象（具有一定的大腦皮層欺騙性）。原地踏步期間，預設朝向正前方行走，對應的搖桿可以控制行走方向，例如可以後退；原地踏步的速度可以透過調整行走倍率來調控，同時自身踏步的角速度也會直接影響前進速度。
 > 預設情況下，原地踏步功能開啟以後，對應的手柄控制器搖桿功能會失效；但我們增加了一個開關，在沒有偵測到原地踏步時恢復搖桿功能，但可能容易導致暈眩。

### 16. 校準手臂航向角 {#vr_armyaw}
 開啟後，如果手臂節點已開啟，點擊航向校準的時候會同時校正手臂的航向角度。建議航向校準期間手臂對稱放置，自然貼著腋下即可（與胸部大約保持 10~25 度角度），可自行感受校準效果來調整手臂位置。

### 17. 替換控制器位置 {#vr_replace}
 此功能必須先開啟功能開關，也就是上方的「原地行走 & 替換位置」功能開關。開啟以後，如果同時開啟兩隻手的輸出節點，則會使用 rebocap 追蹤器的點位覆蓋到手柄控制器的輸出點位上，此過程要求手柄控制器保持連接狀態。此功能的核心作用是：可以解決手柄控制器在 HMD 頭顯視覺盲區時的定位遺失現象。
 > 注意，部分手柄控制器的射線角度與手柄方向不一致，這時候需要修改 `data/replace_controller_angle.txt` 檔案，調整控制器補償角度；例如 `pico` 的手柄控制器需要修改為 25（對應作用就是向前旋轉 25 度），可以依據 T-Pose 時手柄的朝向修改。每次修改後，需要重新切換本功能開關才會生效。

### 18. 胸部雙擊（高級功能） {#vr_tap_chest}
 開啟後，雙擊胸部感測器，用於觸發 航向校準 功能。

 注意：雙擊指的是拍打感測器，而不是雙擊感測器的按鈕！不要誤觸按鈕！拍打間隔最長 0.45 秒，最短 0.2 秒，需要一定力度拍打。另外，睡覺期間存在誤觸發的可能性，建議關閉。

### 19. 腰部雙擊（高級功能） {#vr_tap_waist}
 用法同 胸部雙擊，雙擊後觸發 動作校準 功能。

### VR 自動身高 {#vr_auto_height}
已經遷移到骨架部分，預設開啟，這裡的自動身高是根據頭顯的高度推算出個人身高。但是頭顯的身高測量容易受個人環境影響，而且也和頭顯測量精度有關，目前測量身高的計算方式：`height = headset * 1.05`。

也就是說，校準的時候低頭、抬頭都會影響身高測量，一般情況下，盡量將身高測量誤差控制在 ±3 cm 以內比較好；如果誤差較大，請考慮校準頭顯與地面的高度。

:::danger 測量誤差說明

高度測量誤差較大，和 rebocap 裝置沒有任何關係，和 rebocap 軟體本身也沒有任何關係；rebocap 只是讀取頭顯的高度，然後乘以 1.05 的係數推算出身高。如果誤差較大，通常是一體機高度測量誤差所導致！！！

一體機測量誤差，一般透過校準地面高度能夠解決；如果還是有很大的誤差，請考慮是否是周邊環境影響（一體機測量一般主要以攝影機看到的環境來進行測量），在房間中相對空曠的場地測量可能有所緩解。

:::

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="全部展開" data-collapse-label="收合，按項查看" aria-expanded="false">全部展開</button></div>

<div class="rb-clear"></div>

:::info 本版（V02 Beta03.4.1）已知差異
下列控制項已在本版軟體中出現，但本頁尚未逐條展開，後續會補齊：

* VR 面板頂部新增「高幀率模式」與「幀率控制」（可選 180 FPS）。
* VR 面板底部的「敲擊分配」與「管理敲擊規則」，對應本文第 18、19 條的雙擊功能，可在此處查看與調整已分配的敲擊動作。
:::

<br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>