---
sidebar_position: 1
title: "Connection"
---

This page describes the four panels under the **Connection** tab: **Status**, **General Calibration**, **PC**, and **VR**. The third column is shown as `PC` or `SteamVR` depending on the motion capture mode.

**How to use this page:** Click the **feature list** of each panel to view the corresponding description, or click "Expand All" at the end of the panel to see everything at once. The `↻` icon at the top-right of each panel restores that panel's parameters to defaults, and `?` opens the help documentation for the current panel. The buttons in the panel mockups change with the device state; refer to the software for the actual state.

:::info Applicable version
This page corresponds to **Rebocap V02 Beta03.4.1** (2026-12). Any differences from V01 and earlier versions are explained separately at the relevant switch.
:::

| Panel | What it is for |
| :--- | :--- |
| Status | Connect the receiver, view connection status, switch motion capture mode |
| General Calibration | Motion calibration and key parameters during calibration |
| PC | Parameters and controls for general PC motion capture |
| VR | Parameters and controls for SteamVR motion capture |

<a id="status"></a>

## Status Panel

<p class="rb-grid-lead">8 controls · click the feature list for details</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Status panel mockup">
<div class="rb-ui-head">
<span class="rb-ui-title">Status</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Open help documentation">?</span></span>
</div>
<div class="rb-ui-status"><span class="rb-ui-pill">Connected</span></div>
<div class="rb-ui-btn rb-ui-btn-disabled">Connect</div>
<div class="rb-ui-btn">Shutdown</div>
<div class="rb-ui-sub">Motion Capture Mode</div>
<div class="rb-ui-seg"><span>PC</span><span class="is-on">VR</span></div>
<div class="rb-ui-row"><span>Log Window</span><span class="rb-ui-row-end"><span class="rb-ui-trash" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg></span><span class="rb-ui-switch"><input id="rbui-st-log" type="checkbox" disabled aria-label="Log Window"><label class="rb-ui-switch-ui" for="rbui-st-log"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>Adv Settings</span><span class="rb-ui-switch"><input id="rbui-st-adv" type="checkbox" checked disabled aria-label="Adv Settings"><label class="rb-ui-switch-ui" for="rbui-st-adv"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-btn">Load Config</div>
<div class="rb-ui-btn">Export Config</div>
<div class="rb-ui-btn">Restore Defaults</div>
<div class="rb-ui-help">Help documentation</div>
</div>
<p class="rb-ui-hint">Mockup: refer to the software for the actual interface state.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#st_state">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Status Display</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Green = Connected</span>
  </span>
</a>
<a class="rb-feature" href="#st_connect">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 7V3M15 7V3"></path><path d="M7 7h10v4a5 5 0 0 1-10 0z"></path><path d="M12 16v4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Connect Button</span>
    <span class="rb-feature-state">Gray / white states</span>
  </span>
</a>
<a class="rb-feature" href="#st_power">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"></path><path d="M6.5 6.5a8 8 0 1 0 11 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Shutdown Button</span>
    <span class="rb-feature-state">Shut down all</span>
  </span>
</a>
<a class="rb-feature" href="#st_mode">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="7" width="8" height="10" rx="2"></rect><rect x="13" y="7" width="8" height="10" rx="2"></rect></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Motion Capture Mode</span>
    <span class="rb-feature-state">Falls back to PC if VR is not connected</span>
  </span>
</a>
<a class="rb-feature" href="#st_log">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Log Window</span>
    <span class="rb-feature-state">Off by default</span>
  </span>
</a>
<a class="rb-feature" href="#st_help">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-.9.7-1.7 1.2-1.7 2.4"></path><circle cx="12" cy="17" r=".8"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Help documentation</span>
    <span class="rb-feature-state">On every panel</span>
  </span>
</a>
<a class="rb-feature" href="#st_advanced">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="15" cy="7" r="2"></circle><circle cx="10" cy="17" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Adv Settings</span>
    <span class="rb-feature-state">Entry to advanced features</span>
  </span>
</a>
<a class="rb-feature" href="#st_config">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16v12H4z"></path><path d="M4 7l3-3h10l3 3"></path><path d="M9 12h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Load / Export / Restore Defaults</span>
    <span class="rb-feature-state">Advanced operations</span>
  </span>
</a>
</div>
</div>

### 1. Status Display {#st_state}

Indicates the connection status; the icon is green when connected.

### 2. Connect Button {#st_connect}

The label is gray when connection is not possible, meaning the receiver is not plugged in; it is white when connection is possible. If you encounter connection problems, [see here](../../tutorial/connect_and_use#how_to_solve_cannot_connect).

### 3. Shutdown Button {#st_power}

Click to shut down all devices. To shut down a specific sensor, open that sensor's details and shut it down ([see here](../info#close_single_tracker)), or place it in the charging case to shut it down ([see here](../../tutorial/hardware_check#hardware_button_instroction)).

### 4. Motion Capture Mode Switch {#st_mode}

Only users who use SteamVR need to switch to VR mode; for regular scenarios, such as recording animation or non-VR live streaming, switch to PC mode.

Note: If you switch to VR mode while VR is not connected, it automatically switches back to PC mode.

If VR cannot connect, [see here](../../third_party_software_access/steamvr/README.md#vr_cannot_connect).

### 5. Log Switch {#st_log}

In 3D preview mode, the switch is available; logs are hidden by default, and the icon on the right clears the logs. If [3D preview is turned off](../view#how_to_close_3d_preview), logs are shown by default and cannot be turned off.

### 6. Help Documentation Button {#st_help}

Click to open the help documentation for the current panel.

### 7. Adv Settings Toggle {#st_advanced}

When enabled, all advanced features are shown, including: exporting and loading configurations, replacing feet with shoulders, the double-tap sensor function, outputting SteamVR virtual trackers from the `PC` side, modifying the communication channel, transmission signal strength, and magnetic resistance strength. **Read the relevant help documentation before using these features!**

### 8. Load / Export / Restore Defaults {#st_config}

- **Load Config**: Read a previously exported configuration file.
- **Export Config**: Save all current configurations to a file.
- **Restore Defaults**: Restore all configurations to their default values.

These are advanced operations; before using them, we recommend exporting a backup of your current settings.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Expand All" data-collapse-label="Collapse, view item by item" aria-expanded="false">Expand All</button></div>

<div class="rb-clear"></div>

<a id="calibrate"></a>

## General Calibration Panel

<p class="rb-grid-lead">9 controls · click a card to jump to its description</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="General Calibration panel mockup (clickable)">
<div class="rb-ui-head">
<span class="rb-ui-title">General Calibration</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Restore this panel's defaults">↻</span><span class="rb-ui-act" title="Open help documentation">?</span></span>
</div>
<div class="rb-ui-btn">Calibration</div>
<div class="rb-ui-btn">Advanced Calibration</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-speed">
<label class="rb-ui-group-head" for="rbui-speed">Calibration speed settings</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-param"><span>Adaptive Calibration</span><span class="rb-ui-switch"><input id="rbui-autocal" type="checkbox" checked disabled aria-label="Adaptive Calibration"><label class="rb-ui-switch-ui" for="rbui-autocal"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>First Action Wait</span><span class="rb-ui-value">2.0 s</span></div>
<div class="rb-ui-param"><span>Next Action Wait</span><span class="rb-ui-value">1.0 s</span></div>
<div class="rb-ui-param"><span>Stillness Duration</span><span class="rb-ui-value">0.50 s</span></div>
<div class="rb-ui-param"><span>Still Angle Threshold</span><span class="rb-ui-value">8°</span></div>
</div>
</div>
</div>
<div class="rb-ui-cells">
<div class="rb-ui-cell"><span class="rb-ui-label">Mag Assist</span><span class="rb-ui-switch"><input id="rbui-geo" type="checkbox" checked disabled aria-label="Mag Assist"><label class="rb-ui-switch-ui" for="rbui-geo"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Anti-magnetic Mode</span><span class="rb-ui-switch"><input id="rbui-antimag" type="checkbox" disabled aria-label="Anti-magnetic Mode"><label class="rb-ui-switch-ui" for="rbui-antimag"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Motion Smooth</span><span class="rb-ui-switch"><input id="rbui-smooth" type="checkbox" checked disabled aria-label="Motion Smooth"><label class="rb-ui-switch-ui" for="rbui-smooth"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Symmetric Calibration</span><span class="rb-ui-switch"><input id="rbui-sym" type="checkbox" checked disabled aria-label="Symmetric Calibration"><label class="rb-ui-switch-ui" for="rbui-sym"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-advanced">
<label class="rb-ui-group-head" for="rbui-advanced">Adv Settings</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-row"><span>Ground IK</span><span class="rb-ui-switch"><input id="rbui-ground" type="checkbox" checked disabled aria-label="Ground IK"><label class="rb-ui-switch-ui" for="rbui-ground"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Voice and Prepare Time Parallel</span><span class="rb-ui-switch"><input id="rbui-voice" type="checkbox" disabled aria-label="Voice and Prepare Time Parallel"><label class="rb-ui-switch-ui" for="rbui-voice"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>Prepare Time</span><span class="rb-ui-value">4 s</span></div>
<div class="rb-ui-row"><span>Ignore Calibration Cache Expiration</span><span class="rb-ui-switch"><input id="rbui-ignore" type="checkbox" disabled aria-label="Ignore Calibration Cache Expiration"><label class="rb-ui-switch-ui" for="rbui-ignore"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Clear Last Calibration Cache</span><span class="rb-ui-value">Click to run</span></div>
<div class="rb-ui-row"><span>Feet → Shoulders</span><span class="rb-ui-switch"><input id="rbui-shoulder" type="checkbox" disabled aria-label="Feet → Shoulders"><label class="rb-ui-switch-ui" for="rbui-shoulder"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Six-axis Nodes</span><span class="rb-ui-value">Click to Expand</span></div>
</div>
</div>
</div>
<div class="rb-ui-help">Help documentation</div>
</div>
<p class="rb-ui-hint">Mockup: switches show the default state and collapsible sections can be opened; refer to the software for the actual state.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#cal_btn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Calibration</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Required after every wear</span>
  </span>
</a>
<a class="rb-feature" href="#cal_adv">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><path d="M12 8v8M8 12h8"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Advanced Calibration</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Use as needed</span>
  </span>
</a>
<a class="rb-feature" href="#cal_speed">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"></path><circle cx="9" cy="8" r="2.2"></circle><circle cx="15" cy="16" r="2.2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Calibration speed settings<span class="rb-tag is-new">New</span></span>
    <span class="rb-feature-state">Collapsed by default · expandable</span>
  </span>
</a>
<a class="rb-feature" href="#cal_geo">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 7l7-4 7 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Mag Assist<span class="rb-tag is-old">V01: Six-axis</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>On by default</span>
  </span>
</a>
<a class="rb-feature" href="#cal_antimag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Anti-magnetic Mode</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Off by default</span>
  </span>
</a>
<a class="rb-feature" href="#cal_smooth">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 12c3-5 6 5 9 0s6 5 9 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Motion Smooth<span class="rb-tag is-old">Formerly Filter</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>On by default</span>
  </span>
</a>
<a class="rb-feature" href="#cal_sym">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Symmetric Calibration</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>On by default</span>
  </span>
</a>
<a class="rb-feature" href="#cal_more">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Adv Settings Section<span class="rb-tag is-new">4 new items</span></span>
    <span class="rb-feature-state">Collapsed by default</span>
  </span>
</a>
<a class="rb-feature" href="#cal_reset">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6"></path><path d="M20 4v5h-5"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Reset and Help</span>
    <span class="rb-feature-state">Panel-wide</span>
  </span>
</a>
</div>
</div>

### 1. Calibration {#cal_btn}

General calibration requires posing in three postures in sequence: A-Pose, S-Pose, and T-Pose, to establish heading references for the whole body. Recalibrate after every wear and whenever you change location; for posture tips and calibration details, [see here](../../tutorial/connect_and_use#pose_calibration).

During calibration, the software guides you through the postures with voice prompts and progress indicators. When prompted, hold the next posture steady and wait for collection to begin, then breathe naturally; do not pant heavily or keep adjusting.

If calibration fails, possible causes include:

* Wearing that does not match the wearing mode, [see here](../../tutorial/instroction_for_straps#follow_mode)
* Accidentally replacing a point, [see here](../remap#tracker_replace)
* USB driver issues, [see here](../../tutorial/connect_and_use#how_to_solve_cannot_connect)

### 2. Advanced Calibration {#cal_adv}

Compared with the Calibration button, this adds B-Pose, mainly for yaw-angle calibration of the head, chest, and waist nodes. Other functions are consistent with `Calibration`.

### 3. Calibration speed settings {#cal_speed}

Expand "Calibration speed settings" in the mockup above to see these five items.

Click "Calibration speed settings" to expand this group of parameters, which controls the pacing of the calibration flow: how long each posture waits and what counts as "standing still".

**Adaptive Calibration** (on by default) determines when data collection starts. When enabled, calibration no longer advances on a fixed countdown; instead, the software evaluates your state in real time: once the posture is set and your body is basically stable, it begins collecting data for that posture. If you are still adjusting or your body keeps swaying, the interface stays in a waiting state and plays a beep until you stand steady. This way it neither starts before you are ready nor leaves you waiting after you are already in position.

Besides Adaptive Calibration, you can also control the calibration pace manually:

| Parameter | Default | What it does | When to adjust |
| :--- | :--- | :--- | :--- |
| Adaptive Calibration | On | The software decides whether you are standing steady; collection starts once you are steady and continues waiting otherwise | Usually leave on |
| First Action Wait | 2.0 s | Preparation time before the first posture starts | Increase if dressing is slow or you need time to find your position |
| Next Action Wait | 1.0 s | Preparation time before switching to the second and third postures | Decrease if you are comfortable with the movements |
| Stillness Duration | 0.50 s | How long you must remain still continuously before you count as "settled" | Decrease if you keep being judged as "still moving" |
| Still Angle Threshold | 8° | Allowed amount of posture sway; exceeding it counts as still moving | Increase if slight swaying causes failure |

If calibration repeatedly gets stuck at "waiting for you to stand still", first increase Still Angle Threshold, then consider shortening Stillness Duration; adjusting these two is much less trouble than putting the straps back on.

### 4. Mag Assist (called "Six-axis Mode" in V01 and earlier) {#cal_geo}

**Mag Assist** determines whether the yaw angle is corrected using the magnetometer:

* **On** (default): The magnetometer corrects the yaw, so it does not drift even during long use, but the result is affected by the surrounding magnetic field.
* **Off**: This is the old **Six-axis Mode**, which does not use the magnetometer and is therefore completely immune to magnetic interference. The cost is that the gyroscope drifts slowly, showing up as yaw drift after long use.

:::note Users upgrading from older versions
In V01 and earlier software, this switch was called "Six-axis Mode" and worked the opposite way: at that time, turning "Six-axis Mode" on meant **not** using the magnetometer. V02 renamed it "Mag Assist" and turned it on by default: to return to the old Six-axis Mode, turn **Mag Assist** off.
:::

#### Yaw Angle Deviation (skewed yaw) in practice {#head_angle_slant_behavior}

* When standing, the deviation appears as self-rotation, for example in the chest.
* When leaning forward, the deviation makes you bend toward the front side instead of straight ahead.
* When lying down, for example with the legs kept in a straight line with the body, the deviation shows up as a horizontal angle between the legs and the body, such as both legs skewing to the right.

For magnetic environment assessment, [see here](../../QA/magnet)

### 5. Anti-magnetic Mode {#cal_antimag}

- If individual points are in a poor magnetic environment, you can turn on Anti-magnetic Mode.
- If you want the sensor to follow faster when the body sways slightly, you can turn on Anti-magnetic Mode.
  > For example, when swaying left and right, Anti-magnetic Mode follows faster than non-anti-magnetic mode. Non-anti-magnetic mode follows more slowly under slight swaying, but is largely unaffected under large movements.

:::info When to turn off Anti-magnetic Mode

* For users who dance vigorously, we recommend turning off Anti-magnetic Mode and not using 6-axis mode either; dancers are advised to perform in an environment with a good magnetic field.

&emsp;&emsp;&emsp;&emsp;Of course, we may release a professional version of the sensor in the future with better gyroscope performance, perhaps with a vigorous-dance mode that does not use the magnetometer. Stay tuned.
* If the overall magnetic field is very chaotic—for example, a transformer nearby, or large speakers in the room with a wide magnetic radiation range, or use on an iron spring bed—then we recommend turning on 6-axis mode (that is, turning off Mag Assist).

:::

The anti-magnetic switch is remembered by the tracker: each time it is turned on or off, the result is stored in the tracker rather than in the software configuration.

### 6. Motion Smooth (formerly "Filter" in older versions) {#cal_smooth}

Used to smooth motion jitter; it is generally recommended to keep it on. If you find that a certain part still jitters noticeably, check the following:

* First check whether the wearing causes the jitter, such as a tracker hanging loose.
* Check the anti-magnetic level, which is generally recommended to be set to 12. If jitter occurs, adjust it back to 12 and test again; for adjustment, [see here](config#update_reject_mag_and_strenth)

### 7. Symmetric Calibration {#cal_sym}

The switch here takes effect only during calibration. It mainly eliminates magnetic yaw measurement errors (magnetic yaw measurement is derived from the calibration motions; the motions have errors and the magnetic field itself fluctuates, so the measurement has errors too). Generally, it is recommended to keep it on (6-axis mode turns it off automatically). Specifically, during calibration, at the same horizontal position, the yaw angles of the left and right trackers are averaged. For example, if the left upper leg's current standing direction measures a yaw of 10 degrees and the right upper leg measures 20 degrees, the average of 15 degrees is used.

It only needs to be turned off when both legs are at the same horizontal height and the magnetic yaw directions differ greatly. Generally, if the magnetic field differs greatly at the same height, the magnetic environment is poor, and 6-axis mode is recommended.

For magnetic environment assessment, [see here](../../QA/magnet)

### 8. Adv Settings Section {#cal_more}

Expand "Adv Settings" in the mockup above to see this group (collapsed by default).

Click the `⌄` at the bottom center of the panel to expand it. This group contains advanced items added or gathered in V02; it is collapsed by default, and regular users do not need to change it.

* **Ground IK**: Used to adjust foot imbalance—for example, after sitting down, one foot is on the ground while the other is 2 cm above it—and to alleviate vertical oscillation when the feet switch.
* **Voice and Prepare Time Parallel**: Runs the voice prompts and the preparation time in parallel. Off by default.
* **Prepare Time**: Preparation duration before calibration starts; default 4 s.
* **Ignore Calibration Cache Expiration**: Stops checking whether the last calibration cache has expired.
* **Clear Last Calibration Cache**: Clears the cache data left by the last calibration. If calibration is repeatedly abnormal and you have confirmed that the wearing and magnetic field are fine, clear the cache first and calibrate again.
* **Feet → Shoulders**: Advanced feature. When enabled, the feet are automatically replaced by the shoulders, with the left foot corresponding to the left shoulder and the right foot to the right shoulder. Once enabled, you need to turn on `AI Engine`.
* **Six-axis Nodes**: Click to specify which points have six-axis enabled. All are enabled by default; unchecked points use non-six-axis mode.

### 9. Reset and Help {#cal_reset}

The two icons at the top-right of the panel: `↻` resets this panel's parameters to defaults, and `?` opens the help documentation for the current panel. The same icons on the following panels work the same way and are not explained again.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Expand All" data-collapse-label="Collapse, view item by item" aria-expanded="false">Expand All</button></div>

<div class="rb-clear"></div>

<a id="cal_pc_panel"></a>

## PC Panel

<p class="rb-grid-lead">8 controls · click the feature list for details</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="PC panel mockup">
<div class="rb-ui-head">
<span class="rb-ui-title">PC</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Restore this panel's defaults">↻</span><span class="rb-ui-act" title="Open help documentation">?</span></span>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Frame Buffering</span><span class="rb-ui-switch"><input id="rbui-pc-buf" type="checkbox" checked disabled aria-label="Frame Buffering"><label class="rb-ui-switch-ui" for="rbui-pc-buf"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Left-right Mirror</span><span class="rb-ui-switch"><input id="rbui-pc-mir" type="checkbox" checked disabled aria-label="Left-right Mirror"><label class="rb-ui-switch-ui" for="rbui-pc-mir"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>AI engine</span><span class="rb-ui-row-end"><span class="rb-ui-select">with foot</span><span class="rb-ui-switch"><input id="rbui-pc-ai" type="checkbox" checked disabled aria-label="AI engine"><label class="rb-ui-switch-ui" for="rbui-pc-ai"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>Reset Origin</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Auto Reset Interval</span><span class="rb-ui-value">0</span><span class="rb-ui-muted">min</span></span></div>
<div class="rb-ui-row"><span>Yaw Reset</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Skip Wait</span><span class="rb-ui-switch"><input id="rbui-pc-skip" type="checkbox" disabled aria-label="Skip Wait"><label class="rb-ui-switch-ui" for="rbui-pc-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Lock Position</span><span class="rb-ui-switch"><input id="rbui-pc-lockx" type="checkbox" disabled aria-label="Lock Position"><label class="rb-ui-switch-ui" for="rbui-pc-lockx"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Lock Height</span><span class="rb-ui-switch"><input id="rbui-pc-locky" type="checkbox" disabled aria-label="Lock Height"><label class="rb-ui-switch-ui" for="rbui-pc-locky"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Position Offset (m)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span></span></div>
<div class="rb-ui-row"><span>Heading (°)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">Posture Freeze</span><span class="rb-ui-switch"><input id="rbui-pc-freeze" type="checkbox" disabled aria-label="Posture Freeze"><label class="rb-ui-switch-ui" for="rbui-pc-freeze"><span class="rb-ui-knob"></span></label></span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>VMC Output</span><span class="rb-ui-row-end"><span class="rb-ui-muted">VMC Port</span><span class="rb-ui-value">39539</span><span class="rb-ui-switch"><input id="rbui-pc-vmc" type="checkbox" checked disabled aria-label="VMC Output"><label class="rb-ui-switch-ui" for="rbui-pc-vmc"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>VMC Scale</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:60%"></span><span class="rb-ui-slider-knob" style="left:60%"></span></span><span class="rb-ui-value">1.000</span></div>
<div class="rb-ui-row"><span>VR Output</span><span class="rb-ui-switch"><input id="rbui-pc-vrout" type="checkbox" disabled aria-label="VR Output"><label class="rb-ui-switch-ui" for="rbui-pc-vrout"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-action">Start Recording</div>
<div class="rb-ui-action rb-ui-muted">Stop Recording</div>
</div>
<div class="rb-ui-help">Help documentation</div>
</div>
<p class="rb-ui-hint">Mockup: refer to the software for the actual interface state.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#pc_buffer">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16v12H4z"></path><path d="M4 10h16"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Frame Buffering</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>On by default</span>
  </span>
</a>
<a class="rb-feature" href="#pc_mirror">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Mirror Mode</span>
    <span class="rb-feature-state">Use as needed</span>
  </span>
</a>
<a class="rb-feature" href="#pc_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"></rect><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">AI engine</span>
    <span class="rb-feature-state">with foot / no foot</span>
  </span>
</a>
<a class="rb-feature" href="#pc_transform">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M3 12h18"></path><path d="M12 3l-3 3M12 3l3 3M21 12l-3-3M21 12l-3 3"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Position · Orientation · Pose</span>
    <span class="rb-feature-state">Common for streaming / animation</span>
  </span>
</a>
<a class="rb-feature" href="#pc_output">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 12h12"></path><path d="M12 6l6 6-6 6"></path><path d="M20 5v14"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">External Protocol Output</span>
    <span class="rb-feature-state">Third-party software integration</span>
  </span>
</a>
<a class="rb-feature" href="#pc_record">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Recording and Offline Playback</span>
    <span class="rb-feature-state">fbx6 is the legacy format</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a4 4 0 0 0-4 4v10a4 4 0 0 0 8 0V7a4 4 0 0 0-4-4z"></path><path d="M9 9h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Double-tap Calibration · Chest</span>
    <span class="rb-feature-state">Advanced feature</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 3h8v6H8z"></path><path d="M6 15a6 6 0 0 0 12 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Double-tap Calibration · Waist</span>
    <span class="rb-feature-state">Advanced feature</span>
  </span>
</a>
</div>
</div>

These settings do not affect VR users, so VR users can skip this section.

### 1. Frame Buffering {#pc_buffer}

By default, PC mode has a two-frame buffer, about 34 ms. Buffering improves stability—for example, it may reduce drift; users who only capture the upper body can turn it off for more real-time tracking. Frame buffering is disabled by default when `AI Engine` is enabled.

### 2. Mirror Mode {#pc_mirror}

Left-right mirroring, which streamers may need; it works like a mirror, flipping left and right.

### 3. AI engine {#pc_ai}

> When enabled, the character's overall displacement and foot contact are determined by an `AI` model instead of traditional algorithms and heuristics.

> The `PC` version of the AI engine supports two models: one with sensors worn on both feet (`with foot`), and one where the feet can be worn without sensors (`no foot`).

> If no sensors are worn on the feet but the `with foot` model is selected, it automatically switches to `no foot` because that model requires foot sensor data; the `no foot` mode, however, also supports sensors worn on the feet.

### 4. Position, Orientation, and Pose {#pc_transform}

- The inertial mocap origin is prone to drift; you can reset the origin directly (that is, the initial position). You can set your own reset interval: the default of 0 minutes means no automatic reset; if set to `n` minutes, the character's displacement is reset every `n` minutes.

- You can also lock the character's displacement on the horizontal plane and along the vertical axis; streamers generally need both features.

- You can manually adjust the character's reference position and orientation; the default is the origin. Animation and streaming users can use this: for example, if a streamer's room is too small to face the display in a `T-Pose`, they can change the character's orientation after completing motion calibration.

- Position values are in `x y z` order in a right-handed coordinate system and represent global displacement. The positive `x` direction points to the right of the screen, positive `y` points upward in space, and positive `z` points from inside the screen outward. The maximum is 99.9 m; the angle represents the character's facing direction.

- Posture Freeze is designed for streamers, to hold the pose while handling other inconvenient tasks and avoid exposing their posture. When the switch is turned on, the pose freezes at the moment it is turned on; when it is turned off, it returns to the current real-time motion capture state.

### 5. External Protocol Output {#pc_output}

**VMC Output**

For users of the VMC protocol. If third-party software connects through the VMC protocol, you need to turn on VMC Output.

- When it is off, you can adjust the port number, then turn it on again.
- VMC Scale is mainly for fitting the character skeleton. If the skeleton driven in rebocap does not match the target skeleton, it can cause foot sliding, floating feet, or feet below the floor; adjust this to mitigate it. However, if you are using a VRM model, we strongly recommend uploading the VRM model and setting this value to 1.0; if you use other models and want better results, uploading the skeleton is also recommended. The skeleton can be exported with the Blender add-on; for details, see [Blender Plugin Usage](../../plugins/blender#skeleton_export).

**VR Output** (Advanced feature)

> When enabled, if SteamVR is connected, virtual trackers are output to SteamVR automatically. If you need to modify the tracker output nodes, temporarily switch to the `VR` panel, change the VR output configuration, and switch back. What is output here is the position of the tracking points on the current virtual skeleton, unaffected by the headset.

> This is the community's guide for using SteamVR without a headset; the official team accepts no responsibility for any consequences. It is for reference only and is available in Chinese only; for other languages, please use your browser's translation feature: https://forum.rebocap.site/t/vmt-rebocap/240

### 6. Recording and Offline Playback {#pc_record}

**Recording**

> The basic workflow is: Start Recording → Stop Recording → Export Motion. Three formats can be exported here: fbx, bvh, and dae. Support for `MMD` animation is planned for the future.

> Note that fbx6 is the legacy FBX format, which many of the latest programs no longer support.

> The exported FBX skeleton is compatible with `Mixamo` and can be imported directly into `Blender` and other 3D software. Root motion and adding a `T-Pose` are optional: by default motion capture moves the hip node; with root motion, the root node moves instead. Also, if you want the animation to start with the `T-Pose` default pose, you can enable this option.

> If you need to create animations with FBX, please note that you must use rotation data, not the absolute bone directions in the exported FBX. We will later invite community members to record videos on making animations with motion capture data.

<span id="offline-playback" class="legacy-anchor-alias" aria-hidden="true"></span>

**Offline Playback**

> Purpose: Load and play exported `.rebo_anim` raw recording data offline.

> Usage: Click Offline Load, select the raw recording data file, and the animation starts playing automatically, behaving the same as online. Before loading, you can modify the user skeleton and choose whether to use `IK`, whether to use `AI Engine`, etc.; motion capture parameter changes take effect immediately.

> Playback speed is adjustable, but it changes the SDK output frame rate; there is currently no resampling or interpolation strategy. You can pause playback, start playback, loop playback, and so on. After playback finishes, the playback control button's text does not change state; to play again, click the playback control button twice.

> Recordings run at 60 fps, so you can calculate the target frame number from the time. For example, to jump to 10.5 seconds, jump to frame 630; after you change the frame number, it seeks immediately.

:::info Using the official default data

If users want to know whether their own software can be supported, or simply want to check the effect, they can use offline playback. At the current stage, the offline data is a dance video; it is recommended to upload the skeleton in advance, switch to `AI Engine`, use the `with foot` mode, and turn on `Ground IK`.

Because the performer wore the waist sensor on the abdomen rather than the hip when recording, it is recommended to set Waist Flexibility under the `IK` parameters in the motion capture settings to 1.3, IK Weight to 1.4, and Leg Bend to around 3.5.

:::

### 7. Double-tap Calibration – Chest {#pc_tap_chest}

When enabled, double-tapping the sensor triggers a function; double-tapping the chest resets the origin.

Note: Double-tap means tapping the sensor, not double-pressing the sensor's button! Do not press the button by accident! The interval between taps is at most 0.45 seconds and at least 0.2 seconds, and you need to tap with some force.

### 8. Double-tap Calibration – Waist {#pc_tap_waist}

When enabled, double-tapping the sensor triggers a function: double-tapping the chest resets the origin, and double-tapping the waist triggers Motion Calibration.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Expand All" data-collapse-label="Collapse, view item by item" aria-expanded="false">Expand All</button></div>

<div class="rb-clear"></div>

<a id="vr_pannel"></a>

## VR Panel

<p class="rb-grid-lead">20 controls · click the feature list for details</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="VR panel mockup">
<div class="rb-ui-head">
<span class="rb-ui-title">SteamVR</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Restore this panel's defaults">↻</span><span class="rb-ui-act" title="Open help documentation">?</span></span>
</div>
<div class="rb-ui-row"><span class="rb-ui-action-grow">Yaw Reset</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Skip Wait</span><span class="rb-ui-switch"><input id="rbui-vr-skip" type="checkbox" checked disabled aria-label="Skip Wait"><label class="rb-ui-switch-ui" for="rbui-vr-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>High Frame Rate Mode</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-fps" type="checkbox" checked disabled aria-label="High Frame Rate Mode"><label class="rb-ui-switch-ui" for="rbui-vr-fps"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Frame Rate Control</span><span class="rb-ui-select">180 FPS</span></span></div>
<div class="rb-ui-row"><span>Headset Position and Angle</span><span class="rb-ui-row-end"><span class="rb-ui-muted">100.0 0.0 0.0 (CM)</span><span class="rb-ui-value">0°</span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Anti Foot Slip</span><span class="rb-ui-switch"><input id="rbui-vr-antislip" type="checkbox" disabled aria-label="Anti Foot Slip"><label class="rb-ui-switch-ui" for="rbui-vr-antislip"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Ground Collision IK</span><span class="rb-ui-switch"><input id="rbui-vr-ground" type="checkbox" checked disabled aria-label="Ground Collision IK"><label class="rb-ui-switch-ui" for="rbui-vr-ground"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Auto Reset</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-recenter" type="checkbox" disabled aria-label="Auto Reset"><label class="rb-ui-switch-ui" for="rbui-vr-recenter"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Reset Threshold</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:55%"></span><span class="rb-ui-slider-knob" style="left:55%"></span></span><span class="rb-ui-value">40</span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>Set "SteamVR" Nodes</span><span class="rb-ui-row-end"><span class="rb-ui-select">Click to Expand</span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Hide on Off</span><span class="rb-ui-switch"><input id="rbui-vr-autohide" type="checkbox" disabled aria-label="Hide on Off"><label class="rb-ui-switch-ui" for="rbui-vr-autohide"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Merge Leg Nodes</span><span class="rb-ui-switch"><input id="rbui-vr-legmerge" type="checkbox" disabled aria-label="Merge Leg Nodes"><label class="rb-ui-switch-ui" for="rbui-vr-legmerge"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Positioning Diagnostics</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-diag" type="checkbox" disabled aria-label="Positioning Diagnostics"><label class="rb-ui-switch-ui" for="rbui-vr-diag"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Distance</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:40%"></span><span class="rb-ui-slider-knob" style="left:40%"></span></span><span class="rb-ui-value">100</span></span></div>
</div>
<div class="rb-ui-row"><span>Virtual Ground Height</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">cm</span></span></div>
<div class="rb-ui-row"><span>AI engine</span><span class="rb-ui-switch"><input id="rbui-vr-ai" type="checkbox" checked disabled aria-label="AI engine"><label class="rb-ui-switch-ui" for="rbui-vr-ai"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-sub rb-ui-sub-left">Tap Assignment</div>
<div class="rb-ui-tap">
<span class="rb-ui-tap-item"><b>7 Chest</b><em>VR · Yaw Reset</em></span>
<span class="rb-ui-tap-item"><b>0 Waist</b><em>VR · Motion Calibration</em></span>
</div>
<div class="rb-ui-action">Manage Tap Rules</div>
<div class="rb-ui-help">Help documentation</div>
</div>
<p class="rb-ui-hint">Mockup: refer to the software for the actual interface state.</p>
</div>
<div class="rb-feature-grid cols-2">
<a class="rb-feature" href="#vr_conn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">SteamVR Connection Status</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Connected = green</span>
  </span>
</a>
<a class="rb-feature" href="#vr_yaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Yaw Reset</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Reset when drifted</span>
  </span>
</a>
<a class="rb-feature" href="#vr_hmd">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Headset Position Information</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Unit: cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_antislip">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Anti Foot Slip</span>
    <span class="rb-feature-state">Recommended for non-intense dance</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ground">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Ground Collision IK</span>
    <span class="rb-feature-state">Corrects foot imbalance</span>
  </span>
</a>
<a class="rb-feature" href="#vr_recenter">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Auto Reset</span>
    <span class="rb-feature-state">Triggers after ~1 s still</span>
  </span>
</a>
<a class="rb-feature" href="#vr_follow">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Chest / Waist Follow Headset</span>
    <span class="rb-feature-state">Use as needed</span>
  </span>
</a>
<a class="rb-feature" href="#vr_vtracker">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Virtual Trackers</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Configure as needed</span>
  </span>
</a>
<a class="rb-feature" href="#vr_autohide">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Hide on Off</span>
    <span class="rb-feature-state">Use as needed</span>
  </span>
</a>
<a class="rb-feature" href="#vr_legmerge">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Merge Leg Nodes</span>
    <span class="rb-feature-state">VRC recommended placement</span>
  </span>
</a>
<a class="rb-feature" href="#vr_diag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Positioning Diagnostics</span>
    <span class="rb-feature-state">Diagnostic aid</span>
  </span>
</a>
<a class="rb-feature" href="#vr_floor">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Virtual Ground Height</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Default 0 cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">AI engine</span>
    <span class="rb-feature-state">Supports 5-point tracking</span>
  </span>
</a>
<a class="rb-feature" href="#vr_loco">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">In-place Locomotion & Replace Position</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Master switch</span>
  </span>
</a>
<a class="rb-feature" href="#vr_walk">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">In-place Locomotion Settings</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Turn on master switch first</span>
  </span>
</a>
<a class="rb-feature" href="#vr_armyaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Calibrate Arm Yaw Angle</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Use as needed</span>
  </span>
</a>
<a class="rb-feature" href="#vr_replace">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Replace Controller Position</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Turn on master switch first</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Double-tap Chest</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Advanced feature</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Double-tap Waist</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Advanced feature</span>
  </span>
</a>
<a class="rb-feature" href="#vr_auto_height">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">VR Auto Height</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>On by default</span>
  </span>
</a>
</div>
</div>

### 1. SteamVR Connection Status {#vr_conn}
If the connection succeeds, the indicator is green; otherwise it is not connected. If it cannot connect, [see here](../../third_party_software_access/steamvr/README.md#vr_cannot_connect)

### 2. Yaw Reset {#vr_yaw}
When performing a yaw reset, make sure there is no sideways angle anywhere in the body; rotation must be around the body's side axis only. For example, stay in A-pose when standing, keep the knees pointing straight ahead when sitting, and keep the body in a straight line when lying down. **Arm yaw calibration is controlled by the separate "Calibrate Arm Yaw Angle" switch**; when that switch is on and the arm output nodes are enabled, yaw calibration also corrects the arms' yaw angle.

The function here is mainly used to recalibrate after the yaw becomes skewed. For how a skewed yaw manifests, see [here](#head_angle_slant_behavior). If you still find skew after calibration, consider these three factors:
   * The strap itself is tilted.
   * **Inside or outside the standalone headset's guardian boundary**: you can enlarge the guardian boundary or turn it off; enlarging it is preferable.
   * If the yaw angle was modified using something like vrc toolkit, reset it to 0.

The Skip Wait switch here mainly shortens the yaw calibration time. When it is off, a time-buffer prompt is shown; when it is on, no buffer time is reserved.

### 3. Headset Position Information {#vr_hmd}
This displays the headset position in CM; the second value is height, and the rightmost is the headset's own pitch angle.

### 4. Anti Foot Slip {#vr_antislip}
With Anti Foot Slip off, body point driving follows the headset position entirely, and the soles are not fixed to the ground. Therefore, in the default mode, foot sliding is inevitable; keeping the body skeleton consistent with the real body can alleviate it.

In addition, when the character's foot height is greater than about 20 cm, the internal calculation automatically switches back to the default mode. When Anti Foot Slip is on, the soles are forced to stick to the floor, producing more natural results in non-fast movements; it is generally recommended for non-intense dance.

### 5. Ground Collision IK {#vr_ground}
> Used to adjust foot imbalance—for example, after sitting down, one foot is on the ground while the other is 2 cm above it—and to alleviate vertical oscillation when the feet switch.

### 6. Auto Reset {#vr_recenter}
Auto Reset here is triggered when the user remains completely still for about 1 second. Reset Threshold refers to the distance of the virtual trackers between the current pose and the follow-mode pose (that is, positioning based entirely on the headset). When the distance of any tracker exceeds the reset threshold, a reset is triggered. Therefore, if the threshold is very low, resets happen frequently, and the visible effect is that the trackers often shift slightly instantaneously.

After a reset, the trackers immediately snap to their follow-mode positions. So if the reset result looks wrong, switch to follow mode to check; the cause may be a skewed yaw angle or a tilted strap.

### 7. Chest | Waist Follow Headset {#vr_follow}
 By default, if Anti Foot Slip is on, the positions of all nodes are determined jointly by the headset and the soles. When this switch is on, the chest and waist node positions are determined only by the headset position.

### 8. Virtual Trackers {#vr_vtracker}
 This controls which virtual trackers are shown, and you can configure them as needed. For example, arm trackers are on by default; you can click here to disable the arm points. If VRC mode is enabled, the upper-leg and lower-leg sensors are merged and placed at the knee position; players can choose whether to enable it based on their situation. Enabling VRC mode does not necessarily perform better in VRC. The options here mainly move the virtual trackers to positions that better match VRC IK calculation points, but that does not mean the result will be better; VRC IK is affected by many factors, such as whether the virtual skeleton matches the real person.

### 9. Hide on Off {#vr_autohide}
 Automatically hides sensors that are not in use, with one special case: if the Merge Leg Nodes function is enabled, the foot sensors are exempt from hiding.

### 10. Merge Leg Nodes {#vr_legmerge}
 Merges the upper-leg and lower-leg virtual sensors to the knee joint. This is also the default recommended sensor joint placement in VRC, but it does not necessarily perform better inside VRC!

### 11. Positioning Diagnostics {#vr_diag}
 This function helps evaluate tracker positioning performance. When enabled, it duplicates a new set of virtual trackers directly in front of you; the distance unit is cm, and the distance can be adjusted with the slider. To see the virtual trackers, it is recommended to switch to the default SteamVR environment! In third-party software such as reborn or VRC, virtual trackers are generally not visible unless a special mode is used.

### 12. Virtual Ground Height {#vr_floor}
 Used to adjust the virtual ground height when using the device in areas above the ground, such as on a bed, or in areas below the original ground. In other cases you can also set it as needed; for example, some players may set Virtual Ground Height slightly above the ground (around 3–5 cm), leaving more room for IK solving and generally producing a slightly better overall result.

### 13. AI engine {#vr_ai}
 Turning on AI engine enables 5-point motion capture: two points on the ankles (recommended about 5 cm above the ankle joint), two points on the thighs, and one point on the waist, which is the minimum wearing requirement. Other points can be worn as needed; if they are not worn, the AI model predicts the orientation of the soles and chest nodes.

### 14. "In-place Locomotion & Replace Position" Feature Switch {#vr_loco}
 Both features are implemented by the rebocap plugin intercepting SteamVR's internal controller signals. They have no effect on official streaming tools such as `steam link` and `pico connect`, but with VD streaming (VirtualDesktop) they prevent VD from switching from controller mode to finger-tracking mode. Each time this feature is turned on or off, SteamVR must be restarted for it to take effect.
 > If this feature is off, you cannot use the In-place Locomotion or Replace Controller Position functions.

### 15. In-place Locomotion Settings {#vr_walk}
 This feature requires the feature switch above, "In-place Locomotion & Replace Position", to be enabled. While in in-place locomotion, the feature hijacks the controller's joystick data (you can choose either the left or right joystick) and simulates joystick input through stepping in place, so that the character in the game walks by stepping in place. This can greatly reduce dizziness when walking with a joystick (it provides some degree of cortical trickery). While stepping in place, the default walking direction is straight ahead, and the corresponding joystick can control the walking direction, for example, you can walk backward. The stepping speed can be adjusted through the movement multiplier, and your own angular stepping speed also directly affects forward speed.
 > By default, once stepping-in-place is enabled, the joystick on the corresponding controller stops working. However, we added a switch that restores joystick function when no stepping in place is detected; this may make dizziness more likely.

### 16. Calibrate Arm Yaw Angle {#vr_armyaw}
 When enabled, if the arm nodes are on, clicking yaw calibration also corrects the arms' yaw angle. During yaw calibration, we recommend placing the arms symmetrically and naturally against the armpits (about 10–25 degrees from the chest); you can try different arm positions to feel which calibration result works best.

### 17. Replace Controller Position {#vr_replace}
 This feature also requires the feature switch above, "In-place Locomotion & Replace Position", to be enabled. Once enabled, if the output nodes of both hands are on at the same time, rebocap tracker points override the controller output points; the controllers must remain connected throughout. The core purpose of this feature is to solve tracking loss when controllers enter the HMD's visual blind spots.
 > Note: For some controllers, the ray-casting angle does not match the controller's direction. In this case, you need to modify the `data/replace_controller_angle.txt` file to change the controller compensation angle. For example, `pico` controllers need to be set to 25 (which rotates forward by 25 degrees). Adjust it based on the controller's orientation in T-pose. After each change, toggle this feature off and back on for it to take effect.

### 18. Double-tap Chest (Advanced feature) {#vr_tap_chest}
 When enabled, double-tapping the chest sensor triggers the Yaw Calibration function.

 Note: Double-tap means tapping the sensor, not double-pressing the sensor's button! Do not press the button by accident! The interval between taps is at most 0.45 seconds and at least 0.2 seconds, and you need to tap with some force. Also, accidental triggering is possible during sleep; we recommend turning this feature off then.

### 19. Double-tap Waist (Advanced feature) {#vr_tap_waist}
 Usage is the same as Double-tap Chest; after double-tapping, it triggers the Motion Calibration function.

### VR Auto Height {#vr_auto_height}
This has been moved to the Skeleton section and is on by default. Auto Height here infers the user's height from the headset height. However, the headset's height measurement is easily affected by the user's environment and also depends on the headset's measurement accuracy. The current height calculation is: `height = headset * 1.05`.

In other words, looking down or looking up during calibration affects the height measurement. In general, try to keep the height measurement error within ±3 cm; if the error is large, consider calibrating the headset's distance from the ground.

:::danger Measurement Error Explanation

A large height measurement error has nothing to do with the rebocap device or the rebocap software itself. Rebocap only reads the headset's height and multiplies it by 1.05 to estimate your height. If the error is large, it is usually caused by the standalone headset's height measurement error!!!

Standalone headset measurement errors can generally be resolved by calibrating the ground height. If the error is still large, consider the surrounding environment (standalone headsets generally measure based on the environment their cameras can see); finding a relatively open area in the room may alleviate it.

:::

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Expand All" data-collapse-label="Collapse, view item by item" aria-expanded="false">Expand All</button></div>

<div class="rb-clear"></div>

:::info Known differences in this version (V02 Beta03.4.1)
The following controls already appear in this version of the software, but have not been documented item by item on this page yet; they will be added later:

* The VR panel now has "High Frame Rate Mode" and "Frame Rate Control" (180 FPS available) at the top.
* The "Tap Assignment" and "Manage Tap Rules" items at the bottom of the VR panel correspond to the double-tap functions in items 18 and 19 of this document; you can view and adjust the assigned tap actions here.
:::

<br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>