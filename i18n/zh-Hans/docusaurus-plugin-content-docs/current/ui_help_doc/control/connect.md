---
sidebar_position: 1
title: "连接"
---

本页说明「连接」页签下的四个面板：**状态**、**通用校准**、**PC**、**VR**。第三列会随动捕模式显示为 `PC` 或 `SteamVR`。

**怎么用这一页：**点击每个面板的**功能列表**查看对应说明；也可以点该面板末尾的「全部展开」一次看完。每个面板右上角的 `↻` 用于把本面板参数恢复默认，`?` 用于打开当前面板对应的帮助文档。面板示意图里的按钮会随设备状态变化，实际以软件为准。

:::info 适用版本
本页对应 **Rebocap V02 Beta03.4.1**（2026-12）。与 V01 及更早版本不一致的地方，会在对应开关处单独说明。
:::

| 面板 | 用来做什么 |
| :--- | :--- |
| 状态 | 连接接收器、查看连接状态、切换动捕模式 |
| 通用校准 | 动作校准，以及校准时的关键参数 |
| PC | 通用 PC 动捕的参数与控制 |
| VR | SteamVR 动捕的参数与控制 |

<a id="status"></a>

## 状态面板

<p class="rb-grid-lead">8 个控件 · 点功能列表查看对应说明</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="状态面板示意图">
<div class="rb-ui-head">
<span class="rb-ui-title">状态</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="打开帮助文档">?</span></span>
</div>
<div class="rb-ui-status"><span class="rb-ui-pill">已连接</span></div>
<div class="rb-ui-btn rb-ui-btn-disabled">连接</div>
<div class="rb-ui-btn">关机</div>
<div class="rb-ui-sub">动捕模式</div>
<div class="rb-ui-seg"><span>PC</span><span class="is-on">VR</span></div>
<div class="rb-ui-row"><span>日志窗口</span><span class="rb-ui-row-end"><span class="rb-ui-trash" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg></span><span class="rb-ui-switch"><input id="rbui-st-log" type="checkbox" disabled aria-label="日志窗口"><label class="rb-ui-switch-ui" for="rbui-st-log"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>高级设置</span><span class="rb-ui-switch"><input id="rbui-st-adv" type="checkbox" checked disabled aria-label="高级设置"><label class="rb-ui-switch-ui" for="rbui-st-adv"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-btn">加载设置</div>
<div class="rb-ui-btn">导出设置</div>
<div class="rb-ui-btn">恢复默认</div>
<div class="rb-ui-help">帮助文档</div>
</div>
<p class="rb-ui-hint">示意图：界面状态以软件为准。</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#st_state">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">状态显示</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>绿色 = 已连接</span>
  </span>
</a>
<a class="rb-feature" href="#st_connect">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 7V3M15 7V3"></path><path d="M7 7h10v4a5 5 0 0 1-10 0z"></path><path d="M12 16v4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">连接按钮</span>
    <span class="rb-feature-state">灰 / 白两种状态</span>
  </span>
</a>
<a class="rb-feature" href="#st_power">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"></path><path d="M6.5 6.5a8 8 0 1 0 11 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">关机按钮</span>
    <span class="rb-feature-state">全部关机</span>
  </span>
</a>
<a class="rb-feature" href="#st_mode">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="7" width="8" height="10" rx="2"></rect><rect x="13" y="7" width="8" height="10" rx="2"></rect></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">动捕模式</span>
    <span class="rb-feature-state">VR 连不上会自动回 PC</span>
  </span>
</a>
<a class="rb-feature" href="#st_log">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">日志窗口</span>
    <span class="rb-feature-state">默认关</span>
  </span>
</a>
<a class="rb-feature" href="#st_help">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-.9.7-1.7 1.2-1.7 2.4"></path><circle cx="12" cy="17" r=".8"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">帮助文档</span>
    <span class="rb-feature-state">每个面板都有</span>
  </span>
</a>
<a class="rb-feature" href="#st_advanced">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="15" cy="7" r="2"></circle><circle cx="10" cy="17" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">高级设置</span>
    <span class="rb-feature-state">高级功能入口</span>
  </span>
</a>
<a class="rb-feature" href="#st_config">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16v12H4z"></path><path d="M4 7l3-3h10l3 3"></path><path d="M9 12h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">加载 / 导出 / 恢复默认</span>
    <span class="rb-feature-state">高级操作</span>
  </span>
</a>
</div>
</div>

### 1. 状态显示 {#st_state}

指示连接状态，图标绿色则是已连接。

### 2. 连接按钮 {#st_connect}

字体为灰色则表示不可连接，说明接收器没有插入，字体白色则可连接，如果遇到连接问题，[请查看这里](../../tutorial/connect_and_use#how_to_solve_cannot_connect)。

### 3. 关机按钮 {#st_power}

点击全部关机。如果想针对某个传感器关机，可以打开该传感器的详情进行关机（[查看这里](../info#close_single_tracker)），或者直接放到充电盒子中关机（[查看这里](../../tutorial/hardware_check#hardware_button_instroction)）。

### 4. 动捕模式切换 {#st_mode}

只有用到 SteamVR 的用户才需要切换为 VR 场景使用；如果是普通场景，比如录制动画、非 VR 场景直播，切换到 PC 模式即可。

注意：切换到 VR 模式后如果 VR 未连接，会自动切回 PC 模式。

VR 无法连接[请查看这里](../../third_party_software_access/steamvr/README.md#vr_cannot_connect)。

### 5. 日志开关 {#st_log}

3D 预览模式下，开关可用，默认不显示日志，右侧图标用于清除日志。如果把 [3D 预览关闭](../view#how_to_close_3d_preview)，日志会默认展示且不可关闭。

### 6. 帮助文档按钮 {#st_help}

点击打开当前面板对应的帮助文档。

### 7. 高级设置开关 {#st_advanced}

开启以后，所有高级功能都会展示，包括：配置的导出和加载操作、脚底替换为肩膀、两次拍打传感器的功能、在 `PC` 端输出 SteamVR 虚拟跟踪器的能力、通信频道修改、发射信号强度、抗磁强度修改等。**使用这些功能前，请务必阅读相关帮助文档！**

### 8. 加载 / 导出 / 恢复默认 {#st_config}

- **加载设置**：读取之前导出的配置文件。
- **导出设置**：把当前所有配置保存成文件。
- **恢复默认**：把所有配置恢复为默认值。

这几项属于高级操作，使用前建议先导出备份当前设置。

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="全部展开" data-collapse-label="收起，按项查看" aria-expanded="false">全部展开</button></div>

<div class="rb-clear"></div>

<a id="calibrate"></a>

## 通用校准面板

<p class="rb-grid-lead">9 个控件 · 点卡片跳到对应说明</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="通用校准面板示意图（可点击）">
<div class="rb-ui-head">
<span class="rb-ui-title">通用校准</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="恢复本面板默认值">↻</span><span class="rb-ui-act" title="打开帮助文档">?</span></span>
</div>
<div class="rb-ui-btn">校准</div>
<div class="rb-ui-btn">进阶校准</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-speed">
<label class="rb-ui-group-head" for="rbui-speed">校准速度配置</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-param"><span>自适应校准</span><span class="rb-ui-switch"><input id="rbui-autocal" type="checkbox" checked disabled aria-label="自适应校准"><label class="rb-ui-switch-ui" for="rbui-autocal"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>首次动作等待</span><span class="rb-ui-value">2.0 s</span></div>
<div class="rb-ui-param"><span>后续动作等待</span><span class="rb-ui-value">1.0 s</span></div>
<div class="rb-ui-param"><span>静止判定时长</span><span class="rb-ui-value">0.50 s</span></div>
<div class="rb-ui-param"><span>静止角度阈值</span><span class="rb-ui-value">8°</span></div>
</div>
</div>
</div>
<div class="rb-ui-cells">
<div class="rb-ui-cell"><span class="rb-ui-label">地磁辅助</span><span class="rb-ui-switch"><input id="rbui-geo" type="checkbox" checked disabled aria-label="地磁辅助"><label class="rb-ui-switch-ui" for="rbui-geo"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">抗磁模式</span><span class="rb-ui-switch"><input id="rbui-antimag" type="checkbox" disabled aria-label="抗磁模式"><label class="rb-ui-switch-ui" for="rbui-antimag"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">运动平滑</span><span class="rb-ui-switch"><input id="rbui-smooth" type="checkbox" checked disabled aria-label="运动平滑"><label class="rb-ui-switch-ui" for="rbui-smooth"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">对称校准</span><span class="rb-ui-switch"><input id="rbui-sym" type="checkbox" checked disabled aria-label="对称校准"><label class="rb-ui-switch-ui" for="rbui-sym"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-advanced">
<label class="rb-ui-group-head" for="rbui-advanced">高级设置</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-row"><span>地面 IK</span><span class="rb-ui-switch"><input id="rbui-ground" type="checkbox" checked disabled aria-label="地面 IK"><label class="rb-ui-switch-ui" for="rbui-ground"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>语音与准备时间并行</span><span class="rb-ui-switch"><input id="rbui-voice" type="checkbox" disabled aria-label="语音与准备时间并行"><label class="rb-ui-switch-ui" for="rbui-voice"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>准备时间</span><span class="rb-ui-value">4 s</span></div>
<div class="rb-ui-row"><span>忽略校准缓存过期时间</span><span class="rb-ui-switch"><input id="rbui-ignore" type="checkbox" disabled aria-label="忽略校准缓存过期时间"><label class="rb-ui-switch-ui" for="rbui-ignore"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>清除上次校准缓存</span><span class="rb-ui-value">点击执行</span></div>
<div class="rb-ui-row"><span>脚底 → 肩膀</span><span class="rb-ui-switch"><input id="rbui-shoulder" type="checkbox" disabled aria-label="脚底替换为肩膀"><label class="rb-ui-switch-ui" for="rbui-shoulder"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>配置六轴节点</span><span class="rb-ui-value">点击展开</span></div>
</div>
</div>
</div>
<div class="rb-ui-help">帮助文档</div>
</div>
<p class="rb-ui-hint">示意图：开关为默认状态，折叠区可点开；实际以软件为准。</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#cal_btn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">校准</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>每次穿戴后都要做</span>
  </span>
</a>
<a class="rb-feature" href="#cal_adv">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><path d="M12 8v8M8 12h8"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">进阶校准</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>按需使用</span>
  </span>
</a>
<a class="rb-feature" href="#cal_speed">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"></path><circle cx="9" cy="8" r="2.2"></circle><circle cx="15" cy="16" r="2.2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">校准速度配置<span class="rb-tag is-new">新增</span></span>
    <span class="rb-feature-state">默认收起 · 可展开</span>
  </span>
</a>
<a class="rb-feature" href="#cal_geo">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 7l7-4 7 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">地磁辅助<span class="rb-tag is-old">V01 称六轴</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>默认开</span>
  </span>
</a>
<a class="rb-feature" href="#cal_antimag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">抗磁模式</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>默认关</span>
  </span>
</a>
<a class="rb-feature" href="#cal_smooth">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 12c3-5 6 5 9 0s6 5 9 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">运动平滑<span class="rb-tag is-old">旧称滤波</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>默认开</span>
  </span>
</a>
<a class="rb-feature" href="#cal_sym">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">对称校准</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>默认开</span>
  </span>
</a>
<a class="rb-feature" href="#cal_more">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">高级设置折叠区<span class="rb-tag is-new">新增 4 项</span></span>
    <span class="rb-feature-state">默认收起</span>
  </span>
</a>
<a class="rb-feature" href="#cal_reset">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6"></path><path d="M20 4v5h-5"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">重置与帮助</span>
    <span class="rb-feature-state">面板通用</span>
  </span>
</a>
</div>
</div>

### 1. 校准 {#cal_btn}

通用校准需要依次摆出三个姿态：A-Pose、S-Pose、T-Pose，为全身建立朝向基准。每次穿戴完成、更换场地后都需要重新校准；动作要领与校准细节[请查看这里](../../tutorial/connect_and_use#pose_calibration)。

校准过程中，软件会用语音和进度提示引导你切换姿态。听到提示后保持下一个姿态稳定，等它开始采集再自然呼吸，不要大口喘气或来回调整。

如果校准失败，可能是以下原因：

* 佩戴不符合佩戴模式，[请查看这里](../../tutorial/instroction_for_straps#follow_mode)
* 误触替换点位，[请查看这里](../remap#tracker_replace)
* USB驱动问题导致，[请查看这里](../../tutorial/connect_and_use#how_to_solve_cannot_connect)

### 2. 进阶校准 {#cal_adv}

相比于校准按钮，这里新增了 B-Pose，主要用于 头部、胸部、腰部 节点的航向角校准。其它和 `校准` 功能保持一致。

### 3. 校准速度配置 {#cal_speed}

在上面那张示意图里展开「校准速度配置」，就能看到这五项。

点击「校准速度配置」可以展开这一组参数，用来控制校准流程的节奏：每个姿态等多久、什么状态才算「站定」。

**自适应校准**（默认开启）决定采集时机。开启后，校准不再按固定倒计时机械推进，而是由软件实时判断你的状态：姿态摆好、身体基本稳定下来，它就开始采集这一姿态的数据；如果你还在调整、身体持续晃动，界面会停留在等待状态，并发出「嘀」的提示音，直到你站稳为止。这样既不会在你还没摆好时抢跑，也不会让你站好了还在干等。

在自适应校准之外，还可以手动控制校准节奏：

| 参数 | 默认值 | 作用 | 什么时候调 |
| :--- | :--- | :--- | :--- |
| 自适应校准 | 开启 | 由软件判断你是否站稳，站稳即采集，没站稳继续等待 | 一般保持开启 |
| 首次动作等待 | 2.0 s | 第一个姿态开始前的准备时间 | 穿戴慢、需要找位置时调大 |
| 后续动作等待 | 1.0 s | 第二、第三个姿态切换前的准备时间 | 动作熟练时可以调小 |
| 静止判定时长 | 0.50 s | 需要连续保持静止多久，才判定为「已站定」 | 总被判定「还在动」时可以调小 |
| 静止角度阈值 | 8° | 允许的姿态晃动幅度，超过就认为还在移动 | 轻微晃动就失败时可以调大 |

如果校准反复卡在「等待站定」，先增大静止角度阈值，再考虑缩短静止判定时长；这两项比重新穿一遍绑带省事得多。

### 4. 地磁辅助（V01 及更早版本称「六轴模式」） {#cal_geo}

**地磁辅助**决定航向角是否使用磁力计修正：

* **开启**（默认）：使用磁力计修正航向，长时间使用也不会漂，但效果受周围磁场影响。
* **关闭**：即旧版所说的**六轴模式**，不使用磁力计，因此完全不受磁场干扰；代价是陀螺仪会缓慢漂移，表现为长时间使用后航向角偏移。

:::note 从旧版本升级的用户
在 V01 及更早版本的软件里，这个开关叫「六轴模式」，而且逻辑相反——那时「打开六轴模式」表示**不使用**磁力计。V02 改名「地磁辅助」并默认开启：想回到以前的六轴模式，请把「地磁辅助」**关掉**。
:::

#### 航向角偏移（航向角歪了）具体表现 {#head_angle_slant_behavior}

* 站立的时候歪了，比如胸部，就是自旋转
* 前倾的时候歪了的表现是，你向着正前方弯腰，结果是向着侧前方弯腰
* 躺着的时候，比如腿你是保持和身体一条直线，那么歪了就是你的腿就是和身体有个水平夹角，比如双腿都向右歪了。

磁场环境鉴定，[请查看这里](../../QA/magnet)

### 5. 抗磁模式 {#cal_antimag}

- 对于磁场环境存在个别点位较差的情况，可以开启抗磁模式
- 如果希望传感器在身体小幅度晃动时跟随更快，可以开启抗磁模式
  > 比如左右晃动的情况下，抗磁模式相比于非抗磁模式会跟随更快，非抗磁模式在小幅度晃动下，跟随较慢，但是大幅度下影响不大。

:::info 什么时候关闭抗磁模式

* 对于大幅度跳舞用户，建议关闭抗磁模式，并且也不建议使用6轴模式，跳舞用户建议在磁场良好的环境中进行。

&emsp;&emsp;&emsp;&emsp;当然未来我们也可能会出专业版传感器，陀螺仪性能更优，可能具备大幅度跳舞模式，不使用磁力计，敬请期待
* 如果整体磁场都很混乱，比如附近有变压器，或者房间有大喇叭，并且磁场辐射范围广，或者在铁质弹簧床上使用，那么建议开启6轴模式（即关闭地磁辅助）。

:::

抗磁开关由跟踪器记忆，也就是每次打开和关闭会将结果存放在跟踪器中，而不是存放于软件配置中。

### 6. 运动平滑（旧版称「滤波」） {#cal_smooth}

用于平滑动作抖动，一般情况下建议开启，如果发现某个部位抖动还是比较大，检查如下：

* 先检查穿戴是否导致抖动，比如跟踪器悬空
* 检查抗磁等级，一般建议设置为 12，如果发生抖动，请调节会 12 再测试，调节[请查看这里](config#update_reject_mag_and_strenth)

### 7. 对称校准 {#cal_sym}

这里的开关只在校准时刻生效，主要用于消除磁场航向角测量误差（磁场航向角测量是根据校准动作来测量，校准动作存在误差，而且磁场本身存在抖动，因此测量也会存在误差），一般建议开启【6轴模式会自动关闭】。具体作用是，校准的时候，在同一水平位置下，会对左右两个跟踪器的航向角取均值，比如左上腿当前站立方向测量航向角为10度，右上腿测量是20度，那么会采用15度均值。

只有左右双腿在同一水平高度下，磁场航向方向差异较大，才需要关闭，一般如果同一高度下磁场差异较大，说明磁场环境较差，建议使用6轴。

关于磁场环境鉴定，[请查看这里](../../QA/magnet)

### 8. 高级设置折叠区 {#cal_more}

在上面那张示意图里展开「高级设置」，可以看到这一组（默认收起）。

点击面板底部中间的 `⌄` 展开。这一组是 V02 新增或收纳进来的高级项，默认收起，普通用户不需要改动。

* **地面 IK**：用于调节双脚不平衡问题，比如坐下后，双脚一只脚在地面，另一只脚离地面 2cm 高，同时可以缓解双脚切换过程中上下震荡问题。
* **语音与准备时间并行**：让语音提示与准备时间同时进行，默认关闭。
* **准备时间**：校准开始前的准备时长，默认 4 s。
* **忽略校准缓存过期时间**：不再校验上一次校准缓存是否过期。
* **清除上次校准缓存**：清掉上一次校准留下的缓存数据。校准反复异常、又确认佩戴和磁场都没问题时，可以先清一次缓存再校准。
* **脚底 --> 肩膀**：高级功能，开启后，脚底会自动替换为肩膀，左脚对应左肩，右脚对应右肩。开启后，需要打开 `AI Engine`。
* **配置六轴节点**：点开后可指定哪些点位开启六轴功能。默认全部开启，取消勾选的点位使用非六轴模式。

### 9. 重置与帮助 {#cal_reset}

面板右上角的两枚图标：`↻` 把本面板的参数重置为默认值，`?` 打开当前面板的帮助文档。后续面板的这两枚图标功能相同，不再重复说明。

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="全部展开" data-collapse-label="收起，按项查看" aria-expanded="false">全部展开</button></div>

<div class="rb-clear"></div>

<a id="cal_pc_panel"></a>

## PC 面板

<p class="rb-grid-lead">8 个控件 · 点功能列表查看对应说明</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="PC 面板示意图">
<div class="rb-ui-head">
<span class="rb-ui-title">PC</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="恢复本面板默认值">↻</span><span class="rb-ui-act" title="打开帮助文档">?</span></span>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>帧缓存</span><span class="rb-ui-switch"><input id="rbui-pc-buf" type="checkbox" checked disabled aria-label="帧缓存"><label class="rb-ui-switch-ui" for="rbui-pc-buf"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>左右镜像</span><span class="rb-ui-switch"><input id="rbui-pc-mir" type="checkbox" checked disabled aria-label="左右镜像"><label class="rb-ui-switch-ui" for="rbui-pc-mir"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>AI引擎</span><span class="rb-ui-row-end"><span class="rb-ui-select">with_foot</span><span class="rb-ui-switch"><input id="rbui-pc-ai" type="checkbox" checked disabled aria-label="AI引擎"><label class="rb-ui-switch-ui" for="rbui-pc-ai"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>重置原点</span><span class="rb-ui-row-end"><span class="rb-ui-muted">自动重置间隔</span><span class="rb-ui-value">0</span><span class="rb-ui-muted">min</span></span></div>
<div class="rb-ui-row"><span>航向回正</span><span class="rb-ui-row-end"><span class="rb-ui-muted">跳过等待</span><span class="rb-ui-switch"><input id="rbui-pc-skip" type="checkbox" disabled aria-label="跳过等待"><label class="rb-ui-switch-ui" for="rbui-pc-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>锁定位移</span><span class="rb-ui-switch"><input id="rbui-pc-lockx" type="checkbox" disabled aria-label="锁定位移"><label class="rb-ui-switch-ui" for="rbui-pc-lockx"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>锁定高度</span><span class="rb-ui-switch"><input id="rbui-pc-locky" type="checkbox" disabled aria-label="锁定高度"><label class="rb-ui-switch-ui" for="rbui-pc-locky"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>位置偏移(m)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span></span></div>
<div class="rb-ui-row"><span>航向角(°)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">姿态冻结</span><span class="rb-ui-switch"><input id="rbui-pc-freeze" type="checkbox" disabled aria-label="姿态冻结"><label class="rb-ui-switch-ui" for="rbui-pc-freeze"><span class="rb-ui-knob"></span></label></span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>VMC 输出</span><span class="rb-ui-row-end"><span class="rb-ui-muted">VMC 端口号</span><span class="rb-ui-value">39539</span><span class="rb-ui-switch"><input id="rbui-pc-vmc" type="checkbox" checked disabled aria-label="VMC 输出"><label class="rb-ui-switch-ui" for="rbui-pc-vmc"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>VMC 缩放</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:60%"></span><span class="rb-ui-slider-knob" style="left:60%"></span></span><span class="rb-ui-value">1.000</span></div>
<div class="rb-ui-row"><span>VR 输出</span><span class="rb-ui-switch"><input id="rbui-pc-vrout" type="checkbox" disabled aria-label="VR 输出"><label class="rb-ui-switch-ui" for="rbui-pc-vrout"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-action">开始录制</div>
<div class="rb-ui-action rb-ui-muted">停止录制</div>
</div>
<div class="rb-ui-help">帮助文档</div>
</div>
<p class="rb-ui-hint">示意图：界面状态以软件为准。</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#pc_buffer">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16v12H4z"></path><path d="M4 10h16"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">帧缓存</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>默认开</span>
  </span>
</a>
<a class="rb-feature" href="#pc_mirror">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">镜像模式</span>
    <span class="rb-feature-state">按需开启</span>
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
    <span class="rb-feature-title">位置 · 朝向 · 姿态</span>
    <span class="rb-feature-state">直播 / 动画常用</span>
  </span>
</a>
<a class="rb-feature" href="#pc_output">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 12h12"></path><path d="M12 6l6 6-6 6"></path><path d="M20 5v14"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">对外协议输出</span>
    <span class="rb-feature-state">第三方软件接入</span>
  </span>
</a>
<a class="rb-feature" href="#pc_record">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">录制与离线加载</span>
    <span class="rb-feature-state">fbx6 为旧格式</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a4 4 0 0 0-4 4v10a4 4 0 0 0 8 0V7a4 4 0 0 0-4-4z"></path><path d="M9 9h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">双击校准 · 胸部</span>
    <span class="rb-feature-state">高级功能</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 3h8v6H8z"></path><path d="M6 15a6 6 0 0 0 12 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">双击校准 · 腰部</span>
    <span class="rb-feature-state">高级功能</span>
  </span>
</a>
</div>
</div>

这里的设置不影响 VR 使用用户，VR 用户可以跳过这里。

### 1. 帧缓存 {#pc_buffer}

默认情况下，PC 使用会有两帧缓存，约 34ms。缓存能增加稳定性，例如漂移可能会更小；对于半身使用用户，可以关闭，跟随会更实时。帧缓存在 `AI Engine` 开启后默认不启用。

### 2. 镜像模式 {#pc_mirror}

左右镜像，主播用户可能需要用到，类似照镜子，左右互反。

### 3. AI 引擎 {#pc_ai}

> 打开后，人物整体的位移和脚底接触由 `AI` 模型判定，而不是使用传统的算法和策略判定。

> `PC` 版本的 AI 引擎支持两种模型：一种是双脚穿戴传感器的（`with foot`），另一种双脚可以不穿戴传感器（`no foot`）。

> 如果双脚没有佩戴传感器却选择了 `with foot` 模型，由于该模型需要使用到双脚传感器数据，因此会自动切换到 `no foot`；而 `no foot` 模式可以支持双脚佩戴传感器。

### 4. 位置和朝向以及姿态 {#pc_transform}

- 惯性动捕原点容易发生漂移，可以直接重置原点（也就是最初的位置）。可以自己设置重置间隔，默认 0 分钟不会自动重置；如果设置为 `n` 分钟，则每 `n` 分钟重置一次人物位移。

- 也可以锁定人物在水平面上的位移，以及垂直平面的位移，这两个功能直播用户一般有需求。

- 可以手动调节人物基准位置以及人物的朝向，默认为原点。动画或者直播用户可以使用：比如部分主播房间很小，没办法朝向显示屏摆出 `T-Pose`，则可以完成动作校准以后修改人物朝向。

- 位置分别是 `x y z` 的顺序，右手坐标系，表示全局位移。`x` 正方向指向屏幕右侧，`y` 正方向指向空间上方，`z` 正方向由屏幕内侧指向外侧，最大值 99.9 米；角度代表人物朝向。

- 姿态冻结针对主播用户开发，用于固定姿态、处理其它不方便的事务，防止暴露姿态。打开开关，姿态会定格在打开开关的瞬间；关闭开关后恢复到当前实时动捕状态。

### 5. 对外协议输出 {#pc_output}

**VMC 输出**

VMC 协议用户会用到。如果第三方软件是通过 VMC 协议接入的，需要打开 VMC 输出。

- 关闭以后可以调节端口号，然后再开启。
- VMC 缩放主要用于适配人物骨架。如果 rebocap 中驱动的人物骨架和目标骨架不一致，会导致滑步、脚底悬空或者脚在地板下等现象，可以调节这里缓解。但如果你使用的是 VRM 模型，强烈建议上传 VRM 模型，这里设置为 1.0；如果使用其它模型并希望有更好的表现，也建议上传骨架。骨架可以通过 Blender 插件导出，具体导出请查看 [Blender 插件使用](../../plugins/blender#skeleton_export)。

**VR 输出**（高级功能）

> 开启后，如果连接上了 SteamVR，会自动输出虚拟跟踪器到 SteamVR 中。如果需要修改跟踪器输出节点，请临时切换到 `VR` 面板，修改 VR 输出配置，然后切换回来。这里输出的是当前虚拟骨骼上跟踪点的位置，不受头显干扰。

> 这里是社区给出的无头显在 SteamVR 使用说明，官方不承担任何后果，仅供参考，仅有中文，其它语言版本请自行使用浏览器翻译功能：https://forum.rebocap.site/t/vmt-rebocap/240

### 6. 录制和离线加载功能 {#pc_record}

**录制功能**

> 基本使用步骤是：开始录制 → 结束录制 → 动作导出。这里可以导出 3 种类型：fbx、bvh、dae 格式。未来考虑支持 `MMD` 动画。

> 其中，fbx6 是传统 fbx 格式，最新的软件有很多不支持传统 fbx 格式。

> 导出的 FBX 骨架和 `Mixamo` 兼容，可以直接导入到 `Blender` 以及其它 3D 软件中。根动画和增加 `T-Pose` 为可选项：默认动捕移动的是屁股节点，如果是根动画，移动的是根节点。另外，如果希望动画开始部分是 `T-Pose` 默认姿态，可以打开此选项。

> 如果你需要使用 FBX 制作动画，请注意，一定要使用旋转信息，而不是导出的 FBX 的骨骼绝对方向。后续我们会邀请社区成员录制动捕数据制作动画的视频。

<span id="offline-playback" class="legacy-anchor-alias" aria-hidden="true"></span>

**离线加载**

> 用途：用于离线加载和播放导出的 `.rebo_anim` 原始记录数据。

> 用法：点击离线加载，选择原始记录数据文件，即可开始自动播放动画，并且和在线一致。可以在加载以前修改用户骨架，选择是否使用 `IK`、是否使用 `AI Engine` 等，并且动捕参数修改实时生效。

> 播放速度可调节，但是会改变 SDK 输出帧率，目前没有采样和插值策略。可以暂停播放、开始播放、循环播放等。播放完毕后，播放状态控制按钮不会修改文字状态，需要再次播放时，两次点击播放控制按钮即可。

> 录制动画为 60 帧率，因此可以根据时间计算目标帧号。比如希望跳转到 10.5 秒，则可以跳转到 630 帧，修改帧号后会立即跳转。

:::info 使用官方默认数据说明

如果用户希望了解是否能够支持自身的软件，或者希望了解效果，都可以使用离线。目前阶段离线数据是一支舞蹈视频，建议提前上传骨架，修改为 `AI Engine`，使用 `with foot` 模式，并打开 `Ground IK`。

由于录制数据时，动捕人员将腰部传感器佩戴在腹部，而非胯部，因此建议将动捕参数中 `IK` 参数里的腰部灵活性修改为 1.3，IK 权重建议设置为 1.4，腿部弯曲修改为 3.5 附近。

:::

### 7. 双击校准-胸部 {#pc_tap_chest}

开启后，双击传感器可以实现触发功能，胸部双击用于重置原点。

注意：双击指的是拍打传感器，而不是双击传感器的按钮！不要误触按钮！拍打间隔最长 0.45 秒，最短 0.2 秒，需要一定力度拍打。

### 8. 双击校准-腰部 {#pc_tap_waist}

开启后，双击传感器可以实现触发功能：胸部双击用于重置原点，腰部双击用于触发动作校准功能。

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="全部展开" data-collapse-label="收起，按项查看" aria-expanded="false">全部展开</button></div>

<div class="rb-clear"></div>

<a id="vr_pannel"></a>

## VR 面板

<p class="rb-grid-lead">20 个控件 · 点功能列表查看对应说明</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="VR 面板示意图">
<div class="rb-ui-head">
<span class="rb-ui-title">SteamVR</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="恢复本面板默认值">↻</span><span class="rb-ui-act" title="打开帮助文档">?</span></span>
</div>
<div class="rb-ui-row"><span class="rb-ui-action-grow">航向回正</span><span class="rb-ui-row-end"><span class="rb-ui-muted">跳过等待</span><span class="rb-ui-switch"><input id="rbui-vr-skip" type="checkbox" checked disabled aria-label="跳过等待"><label class="rb-ui-switch-ui" for="rbui-vr-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>高帧率模式</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-fps" type="checkbox" checked disabled aria-label="高帧率模式"><label class="rb-ui-switch-ui" for="rbui-vr-fps"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">帧率控制</span><span class="rb-ui-select">180 FPS</span></span></div>
<div class="rb-ui-row"><span>头显位置与角度</span><span class="rb-ui-row-end"><span class="rb-ui-muted">100.0 0.0 0.0 (CM)</span><span class="rb-ui-value">0°</span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>防止脚滑</span><span class="rb-ui-switch"><input id="rbui-vr-antislip" type="checkbox" disabled aria-label="防止脚滑"><label class="rb-ui-switch-ui" for="rbui-vr-antislip"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>地面碰撞IK</span><span class="rb-ui-switch"><input id="rbui-vr-ground" type="checkbox" checked disabled aria-label="地面碰撞IK"><label class="rb-ui-switch-ui" for="rbui-vr-ground"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>自动回正</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-recenter" type="checkbox" disabled aria-label="自动回正"><label class="rb-ui-switch-ui" for="rbui-vr-recenter"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">回正阈值</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:55%"></span><span class="rb-ui-slider-knob" style="left:55%"></span></span><span class="rb-ui-value">40</span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>配置 SteamVR 输出节点</span><span class="rb-ui-row-end"><span class="rb-ui-select">点击展开查看</span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>关机自动隐藏</span><span class="rb-ui-switch"><input id="rbui-vr-autohide" type="checkbox" disabled aria-label="关机自动隐藏"><label class="rb-ui-switch-ui" for="rbui-vr-autohide"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>腿部节点合并</span><span class="rb-ui-switch"><input id="rbui-vr-legmerge" type="checkbox" disabled aria-label="腿部节点合并"><label class="rb-ui-switch-ui" for="rbui-vr-legmerge"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>定位诊断</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-diag" type="checkbox" disabled aria-label="定位诊断"><label class="rb-ui-switch-ui" for="rbui-vr-diag"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">距离</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:40%"></span><span class="rb-ui-slider-knob" style="left:40%"></span></span><span class="rb-ui-value">100</span></span></div>
</div>
<div class="rb-ui-row"><span>虚拟地面高度</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">cm</span></span></div>
<div class="rb-ui-row"><span>AI引擎</span><span class="rb-ui-switch"><input id="rbui-vr-ai" type="checkbox" checked disabled aria-label="AI引擎"><label class="rb-ui-switch-ui" for="rbui-vr-ai"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-sub rb-ui-sub-left">敲击分配</div>
<div class="rb-ui-tap">
<span class="rb-ui-tap-item"><b>7 胸部</b><em>VR · 航向回正</em></span>
<span class="rb-ui-tap-item"><b>0 腰部</b><em>VR · 动作校准</em></span>
</div>
<div class="rb-ui-action">管理敲击规则</div>
<div class="rb-ui-help">帮助文档</div>
</div>
<p class="rb-ui-hint">示意图：界面状态以软件为准。</p>
</div>
<div class="rb-feature-grid cols-2">
<a class="rb-feature" href="#vr_conn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">SteamVR 连接状态</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>连接成功＝绿</span>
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
    <span class="rb-feature-title">头显位置信息</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>单位 cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_antislip">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">防止脚滑</span>
    <span class="rb-feature-state">非激烈舞蹈推荐</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ground">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">地面碰撞 IK</span>
    <span class="rb-feature-state">修正双脚不平衡</span>
  </span>
</a>
<a class="rb-feature" href="#vr_recenter">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">自动回正</span>
    <span class="rb-feature-state">静止约 1 秒触发</span>
  </span>
</a>
<a class="rb-feature" href="#vr_follow">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">胸 / 腰跟随头显</span>
    <span class="rb-feature-state">按需开启</span>
  </span>
</a>
<a class="rb-feature" href="#vr_vtracker">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">虚拟点位</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>按需配置</span>
  </span>
</a>
<a class="rb-feature" href="#vr_autohide">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">关机自动隐藏</span>
    <span class="rb-feature-state">按需开启</span>
  </span>
</a>
<a class="rb-feature" href="#vr_legmerge">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">腿部节点合并</span>
    <span class="rb-feature-state">VRC 推荐位</span>
  </span>
</a>
<a class="rb-feature" href="#vr_diag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">定位诊断</span>
    <span class="rb-feature-state">辅助排查</span>
  </span>
</a>
<a class="rb-feature" href="#vr_floor">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">虚拟地面高度</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>默认 0 cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">AI 引擎</span>
    <span class="rb-feature-state">支持 5 点动捕</span>
  </span>
</a>
<a class="rb-feature" href="#vr_loco">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">原地行走 & 替换位置</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>总开关</span>
  </span>
</a>
<a class="rb-feature" href="#vr_walk">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">原地行走配置</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>需先开总开关</span>
  </span>
</a>
<a class="rb-feature" href="#vr_armyaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">校准手臂航向角</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>按需开启</span>
  </span>
</a>
<a class="rb-feature" href="#vr_replace">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">替换控制器位置</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>需先开总开关</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">胸部双击</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>高级功能</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">腰部双击</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>高级功能</span>
  </span>
</a>
<a class="rb-feature" href="#vr_auto_height">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">VR 自动身高</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>默认开启</span>
  </span>
</a>
</div>
</div>

### 1. SteamVR 连接状态指示 {#vr_conn}
如果连接成功，则为绿色，否则没有连接，无法连接[请查看这里](../../third_party_software_access/steamvr/README.md#vr_cannot_connect)

### 2. 航向回正 {#vr_yaw}
航向回正时，全身务必保持侧边没有角度，只有围绕人体侧边轴向旋转。比如站立时保持 apose，坐下时，膝盖指向位于正前方，躺下时人的身体在一条直线上。**手臂航向校准由单独的「校准手臂航向角」开关控制**，开启该开关且手臂输出节点已打开时，航向校准会同时校正手臂的航向角。

这里的功能主要用于航向歪了后校准，航向歪了的表现见[这里](#head_angle_slant_behavior)，如果校准后仍发现歪斜，请考虑以下三个因素：
   * 绑带本身歪了
   * **位于一体机安全边界或者超出安全边界**，可以扩大安全边界或者关闭安全边界，优先扩大安全边界。
   * 使用类似 vrc toolkit 修改了航向角，需要重置为0

这里的快速跳过开关，主要用于缩短航向校准时间，未开启的情况下，会给出时间预留提示，开启以后将不会预留提示时间。

### 3. 头显位置信息 {#vr_hmd}
这里会显示头显位置，单位是 CM，第二个数据是高度，最右侧是头显自身的俯仰角。

### 4. 防止脚滑 {#vr_antislip}
关闭防止脚滑，身体点位驱动完全按照头显的位置来，不会有脚底固定在地面。因此默认模式下，一定会有脚滑现象，身体骨骼和现实保持一致能够缓解。

另外，当人物的脚底高度大于20cm左右，内部计算也会自动切换到默认模式。防止脚滑开启以后，脚底会强制粘住地板，非快速动作下，表现更自然，一般推荐非激烈舞蹈使用。

### 5. 地面碰撞 IK {#vr_ground}
> 用于调节双脚不平衡问题，比如坐下后，双脚一只脚在地面，另一只脚离地面 2cm 高，同时可以缓解双脚切换过程中上下震荡问题

### 6. 自动回正功能 {#vr_recenter}
这里的自动回正，是用户在全身静止1秒左右会触发自动回正，回正阈值指的是当前姿态和跟随模式（也就是完全根据头显定位）姿态下，虚拟跟踪器的距离，当存在跟踪器的距离大于回正阈值，会触发回正现象，因此如果阈值很低，会频繁发生回正，看到的现象就是跟踪器时常会发生小幅度瞬移。

回正后，跟踪器会立即回正到跟随模式下的位置。因此如果发现回正结果不对，可以切换到跟随模式查看，可能是本身航向角歪了或者是本身绑带歪了。

### 7. 胸|腰 跟随头显 {#vr_follow}
 默认情况下，如果防止脚滑开关打开，那么所有节点位置采用头显和脚底的位置共同决策出来，这里的开关开启以后，胸部和腰部的节点位置只由头显的位置决定。

### 8. 虚拟点位 {#vr_vtracker}
 这里控制显示哪些虚拟跟踪器，可以自行配置。比如默认手臂会开启，可以点击这里，取消手臂点位。如果打开 VRC模式，那么会将上腿和下腿的传感器合并，并放置到膝盖位置，玩家可以根据实际情况选择是否开启，开启 VRC 模式不一定会在 VRC 下表现更好，这里的选项，主要是将虚拟跟踪器放到更符合 VRC IK 计算点位，但是并不代表效果会更好，VRC IK受很多因素影响，比如虚拟骨骼是否和真人一致等。

### 9. 关机自动隐藏 {#vr_autohide}
 把没有用到的传感器自动隐藏起来，但是这里有一个特殊情况，如果使用腿部节点合并功能，则脚底传感器会豁免隐藏功能。

### 10. 腿部节点合并 {#vr_legmerge}
 合并上腿和下腿的虚拟传感器到膝盖关节，这里也是 VRC 默认推荐的传感器关节点位，但是并不意味着在 VRC 内部表现效果更好！

### 11. 定位诊断 {#vr_diag}
 功能是辅助判断跟踪器定位效果，打开以后，会复制一组新的虚拟跟踪器，位置在自身正前方，距离单位是cm，距离可以通过滑动条调节。如果要看到虚拟跟踪器，建议切换到 steamVR 默认场景中查看！第三方软件如 reborn 或者 VRC，非特殊模式一般虚拟跟踪器不可见。

### 12. 虚拟地面高度 {#vr_floor}
 用于在床上等高于地面的区域，或低于原地面的区域使用时，调整虚拟地面高度。其它情况也可以根据实际设置，比如部分玩家，可能将虚拟地面高度设置到地面以上（3~5cm）附近，IK解算空间更大，整体效果会更好一点。

### 13. AI 引擎 {#vr_ai}
 打开AI引擎，可以支持5点动捕，脚腕佩戴两点（建议在脚踝上方5cm左右），大腿佩戴两点，腰部佩戴一点，这是最少点位佩戴要求。其它点位可以自行根据实际情况佩戴，如果不佩戴，则会使用AI模型预测脚底和胸部节点的方向。

### 14. 「原地行走 & 替换位置」功能开关 {#vr_loco}
 这两个功能都是 rebocap 插件采用拦截steamvr内部手柄控制器的方式实现，对于官方串流工具例如 `steam link`、`pico connect` 等没有影响，但是对于 VD 串流（VirtualDesktop），会导致 VD 串流无法从手柄状态切换到手指追踪状态。此功能每次开启或者关闭，需要重启 SteamVR 才会生效。
 > 如果此功能关闭，那么无法使用 原地行走 以及 替换控制器 位置功能。

### 15. 原地行走功能编辑区 {#vr_walk}
 此功能必须要求开启功能开关，也就是上方的 「原地行走 & 替换位置」功能开关。此功能的作用是原地行走的时候，会劫持控制器的摇杆数据（可以自行选择左手摇杆还是右手摇杆），通过原地踏步的形式，模拟产生摇杆数据，从而达到通过原地踏步让游戏中的人物行走的目的，此功能可以比较好的缓解摇杆控制行走时头晕现象（具有一定的大脑皮层欺骗性）。原地踏步期间，默认朝向正前方行走，对应的摇杆可以控制行走方向，比如可以后退，原地踏步的速度可以通过调节行走倍率来调控，同时自身踏步的角速度也会直接影响前进速度。
 > 默认情况下，原地踏步功能开启以后，对应的手柄控制器的摇杆功能会失效，但是我们增加了一个开关，在没有检测到原地踏步时，恢复摇杆功能，但是可能会容易导致头晕。

### 16. 校准手臂航向角 {#vr_armyaw}
 开启后，如果手臂的节点打开，点击航向校准的时候，会同时矫正手臂的航向角度，建议航向校准期间，手臂对称放置，自然贴着腋下即可（和胸部大约保持 10~25度角度），可自行感受校准效果来摆放手臂位置。

### 17. 替换控制器位置 {#vr_replace}
 此功能必须要求开启功能开关，也就是上方的 「原地行走 & 替换位置」功能开关，开启以后，如果同时打开两只手的输出节点，那么会使用 rebocap 跟踪器的点位覆盖到手柄控制器的输出点位上，此过程要求手柄控制器保持连接状态。此功能核心作用是：可以解决手柄控制器在HMD头显视觉盲区时的定位丢失现象。
 > 注意，部分手柄控制器的射线角度和手柄方向不一致，这个时候需要修改 `data/replace_controller_angle.txt` 文件，修改控制器补偿角度，例如 `pico` 的手柄控制器需要修改为25（对应的作用就是向前旋转25度），可以根据 Tpose 的时候手柄的朝向修改，每次修改以后，开关当前功能按钮后生效。

### 18. 胸部双击（高级功能） {#vr_tap_chest}
 开启后，双击胸部传感器，用于触发 航向校准 功能。

 注意：双击指的是拍打传感器，而不是双击传感器的按钮！不要误触按钮！拍打间隔最长 0.45 秒，最短 0.2秒，需要一定力度拍打。另外，睡觉期间，存在误触发可能性，建议关闭。

### 19. 腰部双击（高级功能） {#vr_tap_waist}
 用法同 胸部双击，双击后，触发 动作校准 功能。

### VR 自动身高 {#vr_auto_height}
已经迁移到骨架部分，默认开启，这里的自动身高是根据头显的高度推算出个人身高。但是头显的身高测量容易受个人环境影响，而且也和头显测量精度有关，目前测量身高计算方式：`height = headset * 1.05`。

也就是说，校准的时候低头、抬头都会影响身高测量，一般情况下，尽量保证身高测量误差在 ±3cm以内比较好，如果误差较大，考虑校准头显距离地面高度。

:::danger 测量误差说明

高度测量误差较大，和 rebocap 设备没有任何关系，和rebocap软件本身也没有任何关系，rebocap 只是读取头显的高度，然后乘 1.05 的系数推算出身高，如果误差较大，一般是一体机高度测量误差导致！！！

一体机测量误差，一般校准地面高度能够解决，如果还是有很大的误差，考虑是周边环境影响（一体机测量一般主要以摄像头看到的环境来进行测量），找到房间相对空旷的场地可能有所缓解。

:::

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="全部展开" data-collapse-label="收起，按项查看" aria-expanded="false">全部展开</button></div>

<div class="rb-clear"></div>

:::info 本版（V02 Beta03.4.1）已知差异
下列控件已在本版软件中出现，但本页尚未逐条展开，后续会补齐：

* VR 面板顶部新增「高帧率模式」与「帧率控制」（可选 180 FPS）。
* VR 面板底部的「敲击分配」与「管理敲击规则」，对应本文第 18、19 条的双击功能，可在此处查看和调整已分配的敲击动作。
:::

<br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>