---
sidebar_position: 1
title: "연결"
---

이 페이지는 “연결 (Connect)” 탭 아래의 네 가지 패널인 **상태 (Status)**, **일반 캘리브레이션 (General Calibration)**, **PC**, **VR**을 설명합니다. 세 번째 열은 모션 캡처 모드에 따라 `PC` 또는 `SteamVR`로 표시됩니다.

**이 페이지 사용 방법:** 각 패널의 **기능 목록**을 클릭하면 해당 설명을 볼 수 있고, 패널 끝의 “모두 펼치기”를 클릭하면 한 번에 모두 볼 수 있습니다. 각 패널 오른쪽 위의 `↻`는 이 패널의 매개변수를 기본값으로 되돌리고, `?`는 현재 패널에 해당하는 도움말 문서를 엽니다. 패널 다이어그램의 버튼은 장치 상태에 따라 달라지며, 실제는 소프트웨어를 기준으로 합니다.

:::info 적용 버전
이 페이지는 **Rebocap V02 Beta03.4.1**(2026-12)에 해당합니다. V01 및 이전 버전과 다른 부분은 해당 스위치에서 별도로 설명합니다.
:::

| 패널 | 용도 |
| :--- | :--- |
| 상태 (Status) | 리시버 연결, 연결 상태 확인, 모션 캡처 모드 전환 |
| 일반 캘리브레이션 (General Calibration) | 동작 캘리브레이션 및 캘리브레이션 시의 주요 매개변수 |
| PC | 일반 PC 모션 캡처의 매개변수와 제어 |
| VR | SteamVR 모션 캡처의 매개변수와 제어 |

<a id="status"></a>

## 상태 (Status) 패널

<p class="rb-grid-lead">컨트롤 8개 · 기능 목록을 클릭해 해당 설명 보기</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="상태 패널 다이어그램">
<div class="rb-ui-head">
<span class="rb-ui-title">상태</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="도움말 문서 열기">?</span></span>
</div>
<div class="rb-ui-status"><span class="rb-ui-pill">연결됨</span></div>
<div class="rb-ui-btn rb-ui-btn-disabled">연결</div>
<div class="rb-ui-btn">종료</div>
<div class="rb-ui-sub">모션 캡처 모드</div>
<div class="rb-ui-seg"><span>PC</span><span class="is-on">VR</span></div>
<div class="rb-ui-row"><span>로그 창</span><span class="rb-ui-row-end"><span class="rb-ui-trash" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg></span><span class="rb-ui-switch"><input id="rbui-st-log" type="checkbox" disabled aria-label="로그 창"><label class="rb-ui-switch-ui" for="rbui-st-log"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>고급 설정</span><span class="rb-ui-switch"><input id="rbui-st-adv" type="checkbox" checked disabled aria-label="고급 설정"><label class="rb-ui-switch-ui" for="rbui-st-adv"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-btn">설정 불러오기</div>
<div class="rb-ui-btn">설정 내보내기</div>
<div class="rb-ui-btn">기본값 복원</div>
<div class="rb-ui-help">도움말 문서</div>
</div>
<p class="rb-ui-hint">다이어그램: 화면 상태는 소프트웨어 기준입니다.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#st_state">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">상태 표시 (Status Display)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>초록색 = 연결됨</span>
  </span>
</a>
<a class="rb-feature" href="#st_connect">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 7V3M15 7V3"></path><path d="M7 7h10v4a5 5 0 0 1-10 0z"></path><path d="M12 16v4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">연결 버튼 (Connect Button)</span>
    <span class="rb-feature-state">회색 / 흰색 두 가지 상태</span>
  </span>
</a>
<a class="rb-feature" href="#st_power">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"></path><path d="M6.5 6.5a8 8 0 1 0 11 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">종료 버튼 (Shutdown Button)</span>
    <span class="rb-feature-state">전체 종료</span>
  </span>
</a>
<a class="rb-feature" href="#st_mode">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="7" width="8" height="10" rx="2"></rect><rect x="13" y="7" width="8" height="10" rx="2"></rect></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">모션 캡처 모드 (Motion Capture Mode)</span>
    <span class="rb-feature-state">VR 연결 실패 시 자동으로 PC 복귀</span>
  </span>
</a>
<a class="rb-feature" href="#st_log">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">로그 창 (Log Window)</span>
    <span class="rb-feature-state">기본 꺼짐</span>
  </span>
</a>
<a class="rb-feature" href="#st_help">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-.9.7-1.7 1.2-1.7 2.4"></path><circle cx="12" cy="17" r=".8"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">도움말 문서 (Help documentation)</span>
    <span class="rb-feature-state">모든 패널에 있음</span>
  </span>
</a>
<a class="rb-feature" href="#st_advanced">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="15" cy="7" r="2"></circle><circle cx="10" cy="17" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">고급 설정 (Adv Settings)</span>
    <span class="rb-feature-state">고급 기능 진입점</span>
  </span>
</a>
<a class="rb-feature" href="#st_config">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16v12H4z"></path><path d="M4 7l3-3h10l3 3"></path><path d="M9 12h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">불러오기 / 내보내기 / 기본값 복원 (Load / Export / Restore Defaults)</span>
    <span class="rb-feature-state">고급 작업</span>
  </span>
</a>
</div>
</div>

### 1. 상태 표시 (Status Display) {#st_state}

연결 상태를 표시하며, 아이콘이 초록색이면 연결된 상태입니다.

### 2. 연결 버튼 (Connect Button) {#st_connect}

글자가 회색이면 연결할 수 없다는 뜻으로 리시버가 꽂혀 있지 않음을 나타내며, 글자가 흰색이면 연결할 수 있습니다. 연결 문제가 발생하면 [여기를 참조하십시오](../../tutorial/connect_and_use#how_to_solve_cannot_connect).

### 3. 종료 버튼 (Shutdown Button) {#st_power}

클릭하면 모두 종료됩니다. 특정 센서만 종료하려면 해당 센서의 상세 정보를 열어 종료하거나([여기 참조](../info#close_single_tracker)), 충전 케이스에 넣어 종료할 수 있습니다([여기 참조](../../tutorial/hardware_check#hardware_button_instroction)).

### 4. 모션 캡처 모드 전환 (Motion Capture Mode) {#st_mode}

SteamVR을 사용하는 사용자만 VR 모드로 전환하면 됩니다. 애니메이션 녹화나 비 VR 라이브 스트리밍 같은 일반적인 경우에는 PC 모드로 전환하면 됩니다.

참고: VR 모드로 전환한 뒤 VR이 연결되어 있지 않으면 자동으로 PC 모드로 돌아갑니다.

VR에 연결할 수 없으면 [여기를 참조하십시오](../../third_party_software_access/steamvr/README.md#vr_cannot_connect).

### 5. 로그 스위치 (Log Switch) {#st_log}

3D 미리보기 모드에서는 스위치를 사용할 수 있으며, 기본적으로 로그가 표시되지 않습니다. 오른쪽 아이콘은 로그를 지우는 데 사용됩니다. 만약 [3D 미리보기를 끄면](../view#how_to_close_3d_preview) 로그가 기본적으로 표시되며 끌 수 없습니다.

### 6. 도움말 문서 버튼 (Help Documentation Button) {#st_help}

클릭하면 현재 패널에 해당하는 도움말 문서가 열립니다.

### 7. 고급 설정 스위치 (Adv Settings Toggle) {#st_advanced}

켜면 모든 고급 기능이 표시됩니다. 여기에는 구성 내보내기 및 불러오기 작업, 발바닥을 어깨로 교체, 센서를 두 번 두드리는 기능, `PC`에서 SteamVR 가상 트래커를 출력하는 기능, 통신 채널 수정, 전송 신호 강도, 항자기 강도 수정 등이 포함됩니다. **이러한 기능을 사용하기 전에 반드시 관련 도움말 문서를 읽어 주십시오!**

### 8. 불러오기 / 내보내기 / 기본값 복원 (Load / Export / Restore Defaults) {#st_config}

- **설정 불러오기**: 이전에 내보낸 구성 파일을 읽습니다.
- **설정 내보내기**: 현재의 모든 구성을 파일로 저장합니다.
- **기본값 복원**: 모든 구성을 기본값으로 되돌립니다.

이 항목들은 고급 작업에 속하므로 사용 전에 현재 설정을 내보내 백업하는 것을 권장합니다.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="모두 펼치기" data-collapse-label="접기, 항목별로 보기" aria-expanded="false">모두 펼치기</button></div>

<div class="rb-clear"></div>

<a id="calibrate"></a>

## 일반 캘리브레이션 (General Calibration) 패널

<p class="rb-grid-lead">컨트롤 9개 · 카드를 클릭해 해당 설명으로 이동</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="일반 캘리브레이션 패널 다이어그램(클릭 가능)">
<div class="rb-ui-head">
<span class="rb-ui-title">일반 캘리브레이션</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="이 패널의 기본값 복원">↻</span><span class="rb-ui-act" title="도움말 문서 열기">?</span></span>
</div>
<div class="rb-ui-btn">캘리브레이션</div>
<div class="rb-ui-btn">고급 캘리브레이션</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-speed">
<label class="rb-ui-group-head" for="rbui-speed">캘리브레이션 속도 설정</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-param"><span>적응형 캘리브레이션</span><span class="rb-ui-switch"><input id="rbui-autocal" type="checkbox" checked disabled aria-label="적응형 캘리브레이션"><label class="rb-ui-switch-ui" for="rbui-autocal"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>첫 동작 대기</span><span class="rb-ui-value">2.0 s</span></div>
<div class="rb-ui-param"><span>후속 동작 대기</span><span class="rb-ui-value">1.0 s</span></div>
<div class="rb-ui-param"><span>정지 판정 시간</span><span class="rb-ui-value">0.50 s</span></div>
<div class="rb-ui-param"><span>정지 각도 임계값</span><span class="rb-ui-value">8°</span></div>
</div>
</div>
</div>
<div class="rb-ui-cells">
<div class="rb-ui-cell"><span class="rb-ui-label">자기 보조</span><span class="rb-ui-switch"><input id="rbui-geo" type="checkbox" checked disabled aria-label="자기 보조"><label class="rb-ui-switch-ui" for="rbui-geo"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">항자기 모드</span><span class="rb-ui-switch"><input id="rbui-antimag" type="checkbox" disabled aria-label="항자기 모드"><label class="rb-ui-switch-ui" for="rbui-antimag"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">모션 스무딩</span><span class="rb-ui-switch"><input id="rbui-smooth" type="checkbox" checked disabled aria-label="모션 스무딩"><label class="rb-ui-switch-ui" for="rbui-smooth"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">대칭 캘리브레이션</span><span class="rb-ui-switch"><input id="rbui-sym" type="checkbox" checked disabled aria-label="대칭 캘리브레이션"><label class="rb-ui-switch-ui" for="rbui-sym"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-advanced">
<label class="rb-ui-group-head" for="rbui-advanced">고급 설정</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-row"><span>지면 IK</span><span class="rb-ui-switch"><input id="rbui-ground" type="checkbox" checked disabled aria-label="지면 IK"><label class="rb-ui-switch-ui" for="rbui-ground"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>음성과 준비 시간 병렬</span><span class="rb-ui-switch"><input id="rbui-voice" type="checkbox" disabled aria-label="음성과 준비 시간 병렬"><label class="rb-ui-switch-ui" for="rbui-voice"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>준비 시간</span><span class="rb-ui-value">4 s</span></div>
<div class="rb-ui-row"><span>캘리브레이션 캐시 만료 무시</span><span class="rb-ui-switch"><input id="rbui-ignore" type="checkbox" disabled aria-label="캘리브레이션 캐시 만료 무시"><label class="rb-ui-switch-ui" for="rbui-ignore"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>마지막 캘리브레이션 캐시 삭제</span><span class="rb-ui-value">클릭하여 실행</span></div>
<div class="rb-ui-row"><span>발바닥 → 어깨</span><span class="rb-ui-switch"><input id="rbui-shoulder" type="checkbox" disabled aria-label="발바닥을 어깨로 교체"><label class="rb-ui-switch-ui" for="rbui-shoulder"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>6축 노드 구성</span><span class="rb-ui-value">클릭하여 펼치기</span></div>
</div>
</div>
</div>
<div class="rb-ui-help">도움말 문서</div>
</div>
<p class="rb-ui-hint">다이어그램: 스위치는 기본 상태이고 접이식 영역은 클릭해 펼칠 수 있습니다. 실제는 소프트웨어 기준입니다.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#cal_btn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">캘리브레이션 (Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>착용할 때마다 해야 함</span>
  </span>
</a>
<a class="rb-feature" href="#cal_adv">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><path d="M12 8v8M8 12h8"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">고급 캘리브레이션 (Advanced Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>필요 시 사용</span>
  </span>
</a>
<a class="rb-feature" href="#cal_speed">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"></path><circle cx="9" cy="8" r="2.2"></circle><circle cx="15" cy="16" r="2.2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">캘리브레이션 속도 설정 (Calibration speed settings)<span class="rb-tag is-new">신규</span></span>
    <span class="rb-feature-state">기본 접힘 · 펼칠 수 있음</span>
  </span>
</a>
<a class="rb-feature" href="#cal_geo">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 7l7-4 7 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">자기 보조 (Mag Assist)<span class="rb-tag is-old">V01에서는 6축</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>기본 켜짐</span>
  </span>
</a>
<a class="rb-feature" href="#cal_antimag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">항자기 모드 (Anti-magnetic Mode)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>기본 꺼짐</span>
  </span>
</a>
<a class="rb-feature" href="#cal_smooth">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 12c3-5 6 5 9 0s6 5 9 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">모션 스무딩 (Motion Smooth)<span class="rb-tag is-old">이전 명칭 필터</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>기본 켜짐</span>
  </span>
</a>
<a class="rb-feature" href="#cal_sym">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">대칭 캘리브레이션 (Symmetric Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>기본 켜짐</span>
  </span>
</a>
<a class="rb-feature" href="#cal_more">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">고급 설정 접이식 영역 (Adv Settings Section)<span class="rb-tag is-new">4개 항목 추가</span></span>
    <span class="rb-feature-state">기본 접힘</span>
  </span>
</a>
<a class="rb-feature" href="#cal_reset">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6"></path><path d="M20 4v5h-5"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">재설정 및 도움말 (Reset and Help)</span>
    <span class="rb-feature-state">패널 공통</span>
  </span>
</a>
</div>
</div>

### 1. 캘리브레이션 (Calibration) {#cal_btn}

일반 캘리브레이션에서는 A-Pose, S-Pose, T-Pose의 세 가지 자세를 차례로 취해 전신의 방향 기준을 설정해야 합니다. 착용을 마치거나 장소를 바꿀 때마다 다시 캘리브레이션해야 합니다. 동작 요령과 캘리브레이션 세부 사항은 [여기를 참조하십시오](../../tutorial/connect_and_use#pose_calibration).

캘리브레이션 과정에서 소프트웨어는 음성과 진행 안내로 자세를 전환하도록 안내합니다. 안내를 들은 후에는 다음 자세를 안정적으로 유지하고, 수집이 시작되면 자연스럽게 호흡하십시오. 크게 숨을 몰아쉬거나 이리저리 조정하지 마십시오.

캘리브레이션에 실패했다면 다음과 같은 원인이 있을 수 있습니다:

* 착용이 착용 모드에 맞지 않음, [여기를 참조하십시오](../../tutorial/instroction_for_straps#follow_mode)
* 실수로 지점을 교체함, [여기를 참조하십시오](../remap#tracker_replace)
* USB 드라이버 문제로 인한 경우, [여기를 참조하십시오](../../tutorial/connect_and_use#how_to_solve_cannot_connect)

### 2. 고급 캘리브레이션 (Advanced Calibration) {#cal_adv}

캘리브레이션 버튼에 비해 B-Pose가 추가되었으며, 주로 머리, 가슴, 허리 노드의 요(Yaw) 각도 캘리브레이션에 사용됩니다. 그 외에는 `캘리브레이션` 기능과 동일합니다.

### 3. 캘리브레이션 속도 설정 (Calibration speed settings) {#cal_speed}

위 다이어그램에서 “캘리브레이션 속도 설정”을 펼치면 이 다섯 항목을 볼 수 있습니다.

“캘리브레이션 속도 설정”을 클릭하면 이 매개변수 그룹을 펼칠 수 있으며, 캘리브레이션 진행 리듬, 즉 각 자세를 얼마나 기다릴지, 어떤 상태여야 “정지”로 간주할지를 제어합니다.

**적응형 캘리브레이션 (Adaptive Calibration)** 기능은 기본적으로 켜져 있으며 수집 시점을 결정합니다. 켜면 캘리브레이션이 더 이상 고정된 카운트다운으로 기계적으로 진행되지 않고, 소프트웨어가 사용자의 상태를 실시간으로 판단합니다. 자세를 잡고 몸이 어느 정도 안정되면 해당 자세의 데이터 수집을 시작하고, 아직 조정 중이거나 몸이 계속 흔들리면 화면이 대기 상태에 머무르며 “삐” 소리로 알려 주어 몸을 안정적으로 유지할 때까지 기다립니다. 이렇게 하면 자세를 아직 잡지 않았는데 먼저 수집하거나, 준비를 마쳤는데도 계속 기다리게 되는 일이 없습니다.

적응형 캘리브레이션 외에도 캘리브레이션 리듬을 수동으로 제어할 수 있습니다:

| 매개변수 | 기본값 | 기능 | 조정 시점 |
| :--- | :--- | :--- | :--- |
| 적응형 캘리브레이션 (Adaptive Calibration) | 켜짐 | 소프트웨어가 몸이 안정되었는지 판단하여 안정되면 수집하고, 아니면 계속 대기 | 일반적으로 켜 두기 |
| 첫 동작 대기 (First Action Wait) | 2.0 s | 첫 번째 자세를 시작하기 전 준비 시간 | 착용이 느리거나 위치를 잡아야 할 때 늘리기 |
| 후속 동작 대기 (Next Action Wait) | 1.0 s | 두 번째, 세 번째 자세로 전환하기 전 준비 시간 | 동작에 익숙해지면 줄이기 |
| 정지 판정 시간 (Stillness Duration) | 0.50 s | 얼마나 오래 연속으로 정지해야 “정지 상태”로 판정하는지 | 계속 “움직이는 중”으로 판정될 때 줄이기 |
| 정지 각도 임계값 (Still Angle Threshold) | 8° | 허용되는 자세 흔들림 폭. 이를 넘으면 아직 움직이는 것으로 간주 | 약간의 흔들림에도 실패할 때 늘리기 |

캘리브레이션이 반복적으로 “정지 대기”에서 멈춘다면 먼저 정지 각도 임계값을 늘리고, 그다음에 정지 판정 시간을 줄이는 것을 고려하십시오. 이 두 가지가 스트랩을 다시 착용하는 것보다 훨씬 간편합니다.

### 4. 자기 보조 (Mag Assist) — V01 및 이전 버전에서는 “6축 모드” {#cal_geo}

**자기 보조 (Mag Assist)** 기능은 요 각도에 자력계 보정을 사용할지 결정합니다:

* **켜짐**(기본값): 자력계로 요 방향을 보정하므로 장시간 사용해도 드리프트가 없지만, 주변 자기장의 영향을 받습니다.
* **꺼짐**: 구버전에서 말하는 **6축 모드 (Six-axis Mode)**로, 자력계를 사용하지 않아 자기장 간섭을 전혀 받지 않습니다. 대신 자이로스코프가 천천히 드리프트하여 장시간 사용 후 요 각도가 틀어집니다.

:::note 구버전에서 업그레이드한 사용자
V01 및 이전 버전 소프트웨어에서는 이 스위치를 “6축 모드”라고 불렀고 논리가 반대였습니다. 당시에는 “6축 모드 켜기”가 자력계를 **사용하지 않음**을 의미했습니다. V02에서는 이름을 “자기 보조”로 바꾸고 기본적으로 켜 둡니다. 예전 6축 모드로 돌아가려면 “자기 보조”를 **끄십시오**.
:::

#### 요(Yaw) 각도 편차(요 각도가 틀어짐)의 구체적인 증상 {#head_angle_slant_behavior}

* 서 있을 때 틀어지면(예: 가슴) 제자리에서 회전하는 것처럼 보입니다
* 앞으로 기울일 때 틀어지면 정면으로 허리를 숙여야 하는데 측면 전방으로 숙여지는 식으로 나타납니다
* 누워 있을 때 다리를 몸과 일직선으로 유지했다면, 틀어짐은 다리와 몸 사이에 수평 각도가 생기는 것으로 나타납니다. 예를 들어 양다리가 모두 오른쪽으로 기울어집니다.

자기장 환경 확인: [여기를 참조하십시오](../../QA/magnet)

### 5. 항자기 모드 (Anti-magnetic Mode) {#cal_antimag}

- 자기장 환경에서 일부 지점의 상태가 좋지 않은 경우 항자기 모드를 켤 수 있습니다.
- 몸이 약간 흔들릴 때 센서가 더 빠르게 따라가기를 원하면 항자기 모드를 켤 수 있습니다.
  > 예를 들어 좌우로 흔들리는 경우, 항자기 모드는 비항자기 모드보다 더 빠르게 따라갑니다. 비항자기 모드는 약간 흔들릴 때 따라가는 속도가 느리지만 크게 흔들 때는 영향이 크지 않습니다.

:::info 항자기 모드를 언제 꺼야 할까요

* 크게 춤을 추는 사용자는 항자기 모드를 끄고 6축 모드도 사용하지 않는 것을 권장하며, 자기장 환경이 좋은 곳에서 진행하는 것이 좋습니다.

&emsp;&emsp;&emsp;&emsp;물론 향후 자이로스코프 성능이 더 우수하고 크게 춤출 때 쓰는 모드를 갖춘, 자력계를 사용하지 않는 프로페셔널 센서를 출시할 수도 있으니 기대해 주십시오.
* 주변에 변압기가 있거나 방에 큰 스피커가 있어 자기장 방사 범위가 넓은 경우, 또는 철제 스프링 침대에서 사용하는 등 전체 자기장이 매우 혼란한 경우에는 6축 모드(즉, 자기 보조 끄기)를 켜는 것을 권장합니다.

:::

항자기 스위치는 트래커에 기억됩니다. 즉, 켜고 끌 때마다 그 결과가 소프트웨어 구성이 아니라 트래커에 저장됩니다.

### 6. 모션 스무딩 (Motion Smooth) — 구버전 명칭 “필터” {#cal_smooth}

동작 지터를 부드럽게 하는 데 사용하며, 일반적으로 켜는 것을 권장합니다. 특정 부위의 지터가 여전히 큰 경우 다음과 같이 확인하십시오:

* 먼저 착용 때문에 지터가 생기는지 확인합니다. 예를 들어 트래커가 공중에 뜬 경우입니다.
* 항자기 등급을 확인하여 일반적으로 12로 설정하는 것을 권장합니다. 지터가 발생하면 12로 조정한 뒤 다시 테스트하십시오. 조정은 [여기를 참조하십시오](config#update_reject_mag_and_strenth).

### 7. 대칭 캘리브레이션 (Symmetric Calibration) {#cal_sym}

이 스위치는 캘리브레이션 시에만 적용되며, 주로 자기장 요 각도 측정 오차를 제거하기 위해 사용합니다(자기장 요 각도 측정은 캘리브레이션 동작을 기준으로 측정하는데, 캘리브레이션 동작에 오차가 있고 자기장 자체에도 흔들림이 있어 측정 오차가 발생합니다). 일반적으로 켜는 것을 권장합니다(6축 모드에서는 자동으로 꺼집니다). 구체적인 기능은 캘리브레이션 시 동일한 수평 위치에서 좌우 두 트래커의 요 각도를 평균하는 것입니다. 예를 들어 왼쪽 허벅지의 현재 서 있는 방향 측정 요 각도가 10도이고 오른쪽 허벅지가 20도라면 15도의 평균값을 사용합니다.

왼쪽과 오른쪽 다리가 같은 수평 높이에 있는데 자기장 요 방향 차이가 클 때만 꺼야 합니다. 일반적으로 같은 높이에서 자기장 차이가 크면 자기장 환경이 좋지 않다는 뜻이므로 6축 사용을 권장합니다.

자기장 환경 확인에 대해서는 [여기를 참조하십시오](../../QA/magnet).

### 8. 고급 설정 접이식 영역 (Adv Settings Section) {#cal_more}

위 다이어그램에서 “고급 설정”을 펼치면 이 그룹을 볼 수 있습니다(기본 접힘).

패널 하단 중앙의 `⌄`를 클릭하면 펼쳐집니다. 이 그룹은 V02에서 새로 추가되거나 포함된 고급 항목으로 기본적으로 접혀 있으며, 일반 사용자는 변경할 필요가 없습니다.

* **지면 IK (Ground IK)**: 양발 불균형 문제를 조정하는 데 사용합니다. 예를 들어 앉았을 때 한쪽 발은 지면에 있고 다른 쪽 발은 지면에서 2cm 높이에 있는 경우이며, 양발이 전환되는 과정의 상하 진동 문제도 완화할 수 있습니다.
* **음성과 준비 시간 병렬 (Voice and Prepare Time Parallel)**: 음성 안내와 준비 시간이 동시에 진행되도록 합니다. 기본값은 꺼짐.
* **준비 시간 (Prepare Time)**: 캘리브레이션 시작 전 준비 시간이며 기본값은 4 s입니다.
* **캘리브레이션 캐시 만료 무시 (Ignore Calibration Cache Expiration)**: 마지막 캘리브레이션 캐시가 만료되었는지 더 이상 확인하지 않습니다.
* **마지막 캘리브레이션 캐시 삭제 (Clear Last Calibration Cache)**: 마지막 캘리브레이션에서 남은 캐시 데이터를 지웁니다. 캘리브레이션이 반복적으로 이상하고 착용과 자기장에 문제가 없다고 확인된 경우 먼저 캐시를 한 번 지우고 다시 캘리브레이션해 볼 수 있습니다.
* **발바닥 --> 어깨 (Feet → Shoulders)**: 고급 기능으로, 켜면 발바닥이 자동으로 어깨로 교체되며 왼쪽 발은 왼쪽 어깨, 오른쪽 발은 오른쪽 어깨에 대응합니다. 켠 후에는 `AI Engine`을 켜야 합니다.
* **6축 노드 구성 (Six-axis Nodes)**: 펼치면 어떤 지점에서 6축 기능을 켤지 지정할 수 있습니다. 기본값은 모두 켜짐이며, 체크를 해제한 지점은 비6축 모드를 사용합니다.

### 9. 재설정 및 도움말 (Reset and Help) {#cal_reset}

패널 오른쪽 위의 두 아이콘: `↻`는 이 패널의 매개변수를 기본값으로 되돌리고, `?`는 현재 패널의 도움말 문서를 엽니다. 이후 패널의 두 아이콘도 기능이 동일하므로 다시 설명하지 않습니다.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="모두 펼치기" data-collapse-label="접기, 항목별로 보기" aria-expanded="false">모두 펼치기</button></div>

<div class="rb-clear"></div>

<a id="cal_pc_panel"></a>

## PC 패널

<p class="rb-grid-lead">컨트롤 8개 · 기능 목록을 클릭해 해당 설명 보기</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="PC 패널 다이어그램">
<div class="rb-ui-head">
<span class="rb-ui-title">PC</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="이 패널의 기본값 복원">↻</span><span class="rb-ui-act" title="도움말 문서 열기">?</span></span>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>프레임 버퍼링</span><span class="rb-ui-switch"><input id="rbui-pc-buf" type="checkbox" checked disabled aria-label="프레임 버퍼링"><label class="rb-ui-switch-ui" for="rbui-pc-buf"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>좌우 미러</span><span class="rb-ui-switch"><input id="rbui-pc-mir" type="checkbox" checked disabled aria-label="좌우 미러"><label class="rb-ui-switch-ui" for="rbui-pc-mir"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>AI 엔진</span><span class="rb-ui-row-end"><span class="rb-ui-select">with_foot</span><span class="rb-ui-switch"><input id="rbui-pc-ai" type="checkbox" checked disabled aria-label="AI 엔진"><label class="rb-ui-switch-ui" for="rbui-pc-ai"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>원점 재설정</span><span class="rb-ui-row-end"><span class="rb-ui-muted">자동 재설정 간격</span><span class="rb-ui-value">0</span><span class="rb-ui-muted">min</span></span></div>
<div class="rb-ui-row"><span>요 리셋</span><span class="rb-ui-row-end"><span class="rb-ui-muted">대기 건너뛰기</span><span class="rb-ui-switch"><input id="rbui-pc-skip" type="checkbox" disabled aria-label="대기 건너뛰기"><label class="rb-ui-switch-ui" for="rbui-pc-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>위치 잠금</span><span class="rb-ui-switch"><input id="rbui-pc-lockx" type="checkbox" disabled aria-label="위치 잠금"><label class="rb-ui-switch-ui" for="rbui-pc-lockx"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>높이 잠금</span><span class="rb-ui-switch"><input id="rbui-pc-locky" type="checkbox" disabled aria-label="높이 잠금"><label class="rb-ui-switch-ui" for="rbui-pc-locky"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>위치 오프셋(m)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span></span></div>
<div class="rb-ui-row"><span>요 각도(°)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">자세 고정</span><span class="rb-ui-switch"><input id="rbui-pc-freeze" type="checkbox" disabled aria-label="자세 고정"><label class="rb-ui-switch-ui" for="rbui-pc-freeze"><span class="rb-ui-knob"></span></label></span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>VMC 출력</span><span class="rb-ui-row-end"><span class="rb-ui-muted">VMC 포트 번호</span><span class="rb-ui-value">39539</span><span class="rb-ui-switch"><input id="rbui-pc-vmc" type="checkbox" checked disabled aria-label="VMC 출력"><label class="rb-ui-switch-ui" for="rbui-pc-vmc"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>VMC 스케일</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:60%"></span><span class="rb-ui-slider-knob" style="left:60%"></span></span><span class="rb-ui-value">1.000</span></div>
<div class="rb-ui-row"><span>VR 출력</span><span class="rb-ui-switch"><input id="rbui-pc-vrout" type="checkbox" disabled aria-label="VR 출력"><label class="rb-ui-switch-ui" for="rbui-pc-vrout"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-action">녹화 시작</div>
<div class="rb-ui-action rb-ui-muted">녹화 중지</div>
</div>
<div class="rb-ui-help">도움말 문서</div>
</div>
<p class="rb-ui-hint">다이어그램: 화면 상태는 소프트웨어 기준입니다.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#pc_buffer">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16v12H4z"></path><path d="M4 10h16"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">프레임 버퍼링 (Frame Buffering)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>기본 켜짐</span>
  </span>
</a>
<a class="rb-feature" href="#pc_mirror">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">미러 모드 (Mirror Mode)</span>
    <span class="rb-feature-state">필요 시 켜기</span>
  </span>
</a>
<a class="rb-feature" href="#pc_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"></rect><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">AI 엔진 (AI Engine)</span>
    <span class="rb-feature-state">with foot / no foot</span>
  </span>
</a>
<a class="rb-feature" href="#pc_transform">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M3 12h18"></path><path d="M12 3l-3 3M12 3l3 3M21 12l-3-3M21 12l-3 3"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">위치 · 방향 · 자세 (Position · Orientation · Pose)</span>
    <span class="rb-feature-state">라이브 / 애니메이션에 자주 사용</span>
  </span>
</a>
<a class="rb-feature" href="#pc_output">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 12h12"></path><path d="M12 6l6 6-6 6"></path><path d="M20 5v14"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">외부 프로토콜 출력 (External Protocol Output)</span>
    <span class="rb-feature-state">서드파티 소프트웨어 연동</span>
  </span>
</a>
<a class="rb-feature" href="#pc_record">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">녹화 및 오프라인 재생 (Recording and Offline Playback)</span>
    <span class="rb-feature-state">fbx6는 구형 형식</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a4 4 0 0 0-4 4v10a4 4 0 0 0 8 0V7a4 4 0 0 0-4-4z"></path><path d="M9 9h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">두 번 탭 캘리브레이션 · 가슴 (Double-tap Calibration · Chest)</span>
    <span class="rb-feature-state">고급 기능</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 3h8v6H8z"></path><path d="M6 15a6 6 0 0 0 12 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">두 번 탭 캘리브레이션 · 허리 (Double-tap Calibration · Waist)</span>
    <span class="rb-feature-state">고급 기능</span>
  </span>
</a>
</div>
</div>

여기의 설정은 VR 사용자에게 영향을 주지 않으므로 VR 사용자는 이 부분을 건너뛸 수 있습니다.

### 1. 프레임 버퍼링 (Frame Buffering) {#pc_buffer}

기본적으로 PC에서는 2프레임의 버퍼(약 34ms)가 사용됩니다. 버퍼는 안정성을 높여 드리프트가 줄어들 수 있습니다. 상반신만 사용하는 사용자는 끌 수 있으며, 추적이 더 실시간에 가까워집니다. `AI Engine`을 켜면 프레임 버퍼링은 기본적으로 비활성화됩니다.

### 2. 미러 모드 (Mirror Mode) {#pc_mirror}

좌우를 반전하는 기능으로, 거울처럼 좌우가 뒤바뀝니다. 스트리머 사용자에게 필요할 수 있습니다.

### 3. AI 엔진 (AI Engine) {#pc_ai}

> 켜면 캐릭터 전체의 변위와 발바닥 접촉을 전통적인 알고리즘과 전략이 아니라 `AI` 모델이 판정합니다.

> `PC` 버전의 AI 엔진은 두 가지 모델을 지원합니다. 하나는 양발에 센서를 착용하는 모델(`with foot`)이고, 다른 하나는 양발에 센서를 착용하지 않아도 되는 모델(`no foot`)입니다.

> 양발에 센서를 착용하지 않았는데 `with foot` 모델을 선택하면, 이 모델은 양발 센서 데이터가 필요하므로 자동으로 `no foot`으로 전환됩니다. 반면 `no foot` 모드에서는 양발에 센서를 착용해도 지원합니다.

### 4. 위치, 방향 및 자세 (Position, Orientation, and Pose) {#pc_transform}

- 관성 모션 캡처의 원점은 드리프트가 발생하기 쉽습니다. 원점(즉, 최초 위치)을 직접 재설정할 수 있습니다. 자동 재설정 간격을 직접 설정할 수 있으며, 기본값인 0분은 자동 재설정을 하지 않습니다. `n`분으로 설정하면 `n`분마다 캐릭터의 변위가 재설정됩니다.

- 캐릭터의 수평면 이동과 수직면 이동을 잠글 수도 있습니다. 이 두 기능은 라이브 사용자가 일반적으로 필요로 합니다.

- 캐릭터의 기준 위치와 캐릭터의 방향을 수동으로 조정할 수 있으며, 기본값은 원점입니다. 애니메이션 또는 라이브 사용자가 사용할 수 있습니다. 예를 들어 일부 스트리머의 방이 너무 좁아 디스플레이를 향해 `T-Pose`를 취할 수 없는 경우, 동작 캘리브레이션을 마친 뒤 캐릭터 방향을 수정할 수 있습니다.

- 위치는 `x y z` 순서이고 오른손 좌표계를 사용하며 전역 변위를 나타냅니다. `x` 양의 방향은 화면 오른쪽, `y` 양의 방향은 공간 위쪽, `z` 양의 방향은 화면 안쪽에서 바깥쪽을 향하며, 최댓값은 99.9m입니다. 각도는 캐릭터의 방향을 나타냅니다.

- 자세 고정 (Posture Freeze) 기능은 스트리머 사용자를 위해 개발되었으며, 자세를 고정해 다른 불편한 일을 처리하거나 자세가 노출되는 것을 방지할 때 사용합니다. 스위치를 켜면 자세가 스위치를 켠 순간의 자세로 고정되고, 스위치를 끄면 현재의 실시간 모션 캡처 상태로 돌아갑니다.

### 5. 외부 프로토콜 출력 (External Protocol Output) {#pc_output}

**VMC 출력**

VMC 프로토콜 사용자에게 필요합니다. 서드파티 소프트웨어가 VMC 프로토콜로 연결되는 경우 VMC 출력을 켜야 합니다.

- 끈 상태에서 포트 번호를 조정한 뒤 다시 켤 수 있습니다.
- VMC 스케일은 주로 캐릭터 골격을 맞추기 위해 사용합니다. rebocap에서 구동되는 캐릭터 골격과 대상 골격이 일치하지 않으면 발이 미끄러지거나 발바닥이 뜨거나 발이 바닥 아래에 있는 등의 현상이 발생할 수 있으며, 여기서 조정하여 완화할 수 있습니다. 그러나 VRM 모델을 사용하는 경우 VRM 모델을 업로드하고 이 값을 1.0으로 설정할 것을 강력히 권장합니다. 다른 모델을 사용하면서 더 나은 결과를 원하는 경우에도 골격을 업로드할 것을 권장합니다. 골격은 Blender 플러그인으로 내보낼 수 있습니다. 구체적인 내보내기는 [Blender 플러그인 사용](../../plugins/blender#skeleton_export)을 참조하십시오.

**VR 출력** (고급 기능)

> 켜고 SteamVR에 연결되어 있으면 SteamVR에 가상 트래커가 자동으로 출력됩니다. 트래커 출력 노드를 수정해야 하면 일시적으로 `VR` 패널로 전환하여 VR 출력 구성을 수정한 후 다시 돌아오십시오. 여기서 출력되는 것은 현재 가상 골격 위의 추적 지점 위치이며, 헤드셋의 영향을 받지 않습니다.

> 헤드셋 없이 SteamVR을 사용하는 방법에 대해 커뮤니티에서 제공한 안내입니다. 공식 측은 그 어떤 결과에 대해서도 책임을 지지 않으며 참고용입니다. 중국어 전용이므로 다른 언어 버전은 브라우저 번역 기능을 사용하십시오: https://forum.rebocap.site/t/vmt-rebocap/240

### 6. 녹화 및 오프라인 재생 기능 (Recording and Offline Playback) {#pc_record}

**녹화 기능**

> 기본 사용 순서는 녹화 시작 → 녹화 종료 → 동작 내보내기입니다. 여기서는 fbx, bvh, dae 세 가지 형식으로 내보낼 수 있습니다. 향후 `MMD` 애니메이션 지원도 고려하고 있습니다.

> 그중 fbx6는 전통적인 fbx 형식이며, 최신 소프트웨어 중에는 전통 fbx 형식을 지원하지 않는 경우가 많습니다.

> 내보낸 FBX 골격은 `Mixamo`와 호환되며 `Blender` 및 기타 3D 소프트웨어로 직접 가져올 수 있습니다. 루트 애니메이션과 `T-Pose` 추가는 선택 사항입니다. 기본적으로 모션 캡처는 엉덩이 노드를 이동하며, 루트 애니메이션인 경우 루트 노드를 이동합니다. 또한 애니메이션 시작 부분을 `T-Pose` 기본 자세로 하고 싶으면 이 옵션을 켜면 됩니다.

> FBX를 사용해 애니메이션을 제작해야 하는 경우, 내보낸 FBX의 골격 절대 방향이 아니라 반드시 회전 정보를 사용해야 합니다. 추후 커뮤니티 구성원을 초대해 모션 캡처 데이터로 애니메이션을 만드는 영상을 녹화할 예정입니다.

<span id="offline-playback" class="legacy-anchor-alias" aria-hidden="true"></span>

**오프라인 재생 (Offline Playback)**

> 용도: 내보낸 `.rebo_anim` 원본 기록 데이터를 오프라인에서 로드하고 재생합니다.

> 사용법: 오프라인 로드를 클릭하고 원본 기록 데이터 파일을 선택하면 애니메이션이 자동으로 재생되며, 온라인과 동일하게 동작합니다. 로드하기 전에 사용자 골격을 변경하고 `IK` 사용 여부, `AI Engine` 사용 여부 등을 선택할 수 있으며, 모션 캡처 매개변수 변경도 실시간으로 적용됩니다.

> 재생 속도는 조절할 수 있지만 SDK 출력 프레임률이 변경됩니다. 현재 샘플링과 보간 정책은 없습니다. 일시 정지, 재생 시작, 반복 재생 등이 가능합니다. 재생이 끝나면 재생 상태 제어 버튼의 텍스트 상태는 바뀌지 않으므로, 다시 재생하려면 재생 제어 버튼을 두 번 클릭하면 됩니다.

> 녹화 애니메이션은 60fps이므로 시간으로 대상 프레임 번호를 계산할 수 있습니다. 예를 들어 10.5초로 이동하려면 630프레임으로 이동하면 되며, 프레임 번호를 수정하면 즉시 이동합니다.

:::info 공식 기본 데이터 사용 안내

자신의 소프트웨어를 지원할 수 있는지 알고 싶거나 효과를 확인하고 싶은 사용자는 오프라인 재생을 사용할 수 있습니다. 현재 단계의 오프라인 데이터는 댄스 영상이며, 골격을 미리 업로드하고 `AI Engine`으로 변경하여 `with foot` 모드를 사용하고 `Ground IK`를 켜는 것을 권장합니다.

녹화 데이터 촬영 시 모션 캡처 담당자가 허리 센서를 골반이 아니라 배에 착용했기 때문에, 모션 캡처 매개변수의 `IK` 매개변수에서 허리 유연성을 1.3으로, IK 가중치를 1.4로, 다리 굽힘을 3.5 부근으로 설정하는 것을 권장합니다.

:::

### 7. 두 번 탭 캘리브레이션 - 가슴 (Double-tap Calibration – Chest) {#pc_tap_chest}

켜면 센서를 두 번 탭하여 기능을 트리거할 수 있으며, 가슴 두 번 탭은 원점 재설정에 사용됩니다.

참고: 두 번 탭이란 센서를 두드리는 것을 뜻하며, 센서의 버튼을 두 번 누르는 것이 아닙니다! 버튼을 잘못 누르지 마십시오! 두드리는 간격은 최대 0.45초, 최소 0.2초이며 어느 정도 힘을 주어 두드려야 합니다.

### 8. 두 번 탭 캘리브레이션 - 허리 (Double-tap Calibration – Waist) {#pc_tap_waist}

켜면 센서를 두 번 탭하여 기능을 트리거할 수 있습니다. 가슴을 두 번 탭하면 원점이 재설정되고, 허리를 두 번 탭하면 동작 캘리브레이션 기능이 트리거됩니다.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="모두 펼치기" data-collapse-label="접기, 항목별로 보기" aria-expanded="false">모두 펼치기</button></div>

<div class="rb-clear"></div>

<a id="vr_pannel"></a>

## VR 패널

<p class="rb-grid-lead">컨트롤 20개 · 기능 목록을 클릭해 해당 설명 보기</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="VR 패널 다이어그램">
<div class="rb-ui-head">
<span class="rb-ui-title">SteamVR</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="이 패널의 기본값 복원">↻</span><span class="rb-ui-act" title="도움말 문서 열기">?</span></span>
</div>
<div class="rb-ui-row"><span class="rb-ui-action-grow">요 리셋</span><span class="rb-ui-row-end"><span class="rb-ui-muted">대기 건너뛰기</span><span class="rb-ui-switch"><input id="rbui-vr-skip" type="checkbox" checked disabled aria-label="대기 건너뛰기"><label class="rb-ui-switch-ui" for="rbui-vr-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>고프레임률 모드</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-fps" type="checkbox" checked disabled aria-label="고프레임률 모드"><label class="rb-ui-switch-ui" for="rbui-vr-fps"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">프레임률 제어</span><span class="rb-ui-select">180 FPS</span></span></div>
<div class="rb-ui-row"><span>헤드셋 위치 및 각도</span><span class="rb-ui-row-end"><span class="rb-ui-muted">100.0 0.0 0.0 (CM)</span><span class="rb-ui-value">0°</span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>발 미끄러짐 방지</span><span class="rb-ui-switch"><input id="rbui-vr-antislip" type="checkbox" disabled aria-label="발 미끄러짐 방지"><label class="rb-ui-switch-ui" for="rbui-vr-antislip"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>지면 충돌 IK</span><span class="rb-ui-switch"><input id="rbui-vr-ground" type="checkbox" checked disabled aria-label="지면 충돌 IK"><label class="rb-ui-switch-ui" for="rbui-vr-ground"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>자동 중앙 정렬</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-recenter" type="checkbox" disabled aria-label="자동 중앙 정렬"><label class="rb-ui-switch-ui" for="rbui-vr-recenter"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">중앙 정렬 임계값</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:55%"></span><span class="rb-ui-slider-knob" style="left:55%"></span></span><span class="rb-ui-value">40</span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>SteamVR 출력 노드 구성</span><span class="rb-ui-row-end"><span class="rb-ui-select">클릭하여 펼쳐 보기</span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>종료 시 자동 숨기기</span><span class="rb-ui-switch"><input id="rbui-vr-autohide" type="checkbox" disabled aria-label="종료 시 자동 숨기기"><label class="rb-ui-switch-ui" for="rbui-vr-autohide"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>다리 노드 병합</span><span class="rb-ui-switch"><input id="rbui-vr-legmerge" type="checkbox" disabled aria-label="다리 노드 병합"><label class="rb-ui-switch-ui" for="rbui-vr-legmerge"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>위치 진단</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-diag" type="checkbox" disabled aria-label="위치 진단"><label class="rb-ui-switch-ui" for="rbui-vr-diag"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">거리</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:40%"></span><span class="rb-ui-slider-knob" style="left:40%"></span></span><span class="rb-ui-value">100</span></span></div>
</div>
<div class="rb-ui-row"><span>가상 지면 높이</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">cm</span></span></div>
<div class="rb-ui-row"><span>AI 엔진</span><span class="rb-ui-switch"><input id="rbui-vr-ai" type="checkbox" checked disabled aria-label="AI 엔진"><label class="rb-ui-switch-ui" for="rbui-vr-ai"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-sub rb-ui-sub-left">탭 할당</div>
<div class="rb-ui-tap">
<span class="rb-ui-tap-item"><b>7 가슴</b><em>VR · 요 리셋</em></span>
<span class="rb-ui-tap-item"><b>0 허리</b><em>VR · 동작 캘리브레이션</em></span>
</div>
<div class="rb-ui-action">탭 규칙 관리</div>
<div class="rb-ui-help">도움말 문서</div>
</div>
<p class="rb-ui-hint">다이어그램: 화면 상태는 소프트웨어 기준입니다.</p>
</div>
<div class="rb-feature-grid cols-2">
<a class="rb-feature" href="#vr_conn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">SteamVR 연결 상태 (SteamVR Connection Status)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>연결 성공 = 초록색</span>
  </span>
</a>
<a class="rb-feature" href="#vr_yaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">요 리셋 (Yaw Reset)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>드리프트 시 리셋</span>
  </span>
</a>
<a class="rb-feature" href="#vr_hmd">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">헤드셋 위치 정보 (Headset Position Information)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>단위 cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_antislip">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">발 미끄러짐 방지 (Anti Foot Slip)</span>
    <span class="rb-feature-state">격렬하지 않은 춤에 권장</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ground">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">지면 충돌 IK (Ground Collision IK)</span>
    <span class="rb-feature-state">양발 불균형 보정</span>
  </span>
</a>
<a class="rb-feature" href="#vr_recenter">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">자동 중앙 정렬 (Auto Reset)</span>
    <span class="rb-feature-state">약 1초 정지하면 트리거</span>
  </span>
</a>
<a class="rb-feature" href="#vr_follow">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">가슴 / 허리 헤드셋 따라가기 (Chest / Waist Follow Headset)</span>
    <span class="rb-feature-state">필요 시 켜기</span>
  </span>
</a>
<a class="rb-feature" href="#vr_vtracker">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">가상 트래커 (Virtual Trackers)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>필요 시 구성</span>
  </span>
</a>
<a class="rb-feature" href="#vr_autohide">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">종료 시 자동 숨기기 (Hide on Off)</span>
    <span class="rb-feature-state">필요 시 켜기</span>
  </span>
</a>
<a class="rb-feature" href="#vr_legmerge">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">다리 노드 병합 (Merge Leg Nodes)</span>
    <span class="rb-feature-state">VRC 권장 위치</span>
  </span>
</a>
<a class="rb-feature" href="#vr_diag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">위치 진단 (Positioning Diagnostics)</span>
    <span class="rb-feature-state">문제 해결 보조</span>
  </span>
</a>
<a class="rb-feature" href="#vr_floor">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">가상 지면 높이 (Virtual Ground Height)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>기본 0 cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">AI 엔진 (AI Engine)</span>
    <span class="rb-feature-state">5포인트 모션 캡처 지원</span>
  </span>
</a>
<a class="rb-feature" href="#vr_loco">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">제자리 이동 & 위치 교체 (In-place Locomotion & Replace Position)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>전체 스위치</span>
  </span>
</a>
<a class="rb-feature" href="#vr_walk">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">제자리 이동 설정 (In-place Locomotion Settings)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>먼저 전체 스위치를 켜야 함</span>
  </span>
</a>
<a class="rb-feature" href="#vr_armyaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">팔 요 각도 캘리브레이션 (Calibrate Arm Yaw Angle)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>필요 시 켜기</span>
  </span>
</a>
<a class="rb-feature" href="#vr_replace">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">컨트롤러 위치 교체 (Replace Controller Position)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>먼저 전체 스위치를 켜야 함</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">가슴 두 번 탭 (Double-tap Chest)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>고급 기능</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">허리 두 번 탭 (Double-tap Waist)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>고급 기능</span>
  </span>
</a>
<a class="rb-feature" href="#vr_auto_height">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">VR 자동 높이 (VR Auto Height)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>기본 켜짐</span>
  </span>
</a>
</div>
</div>

### 1. SteamVR 연결 상태 표시 (SteamVR Connection Status) {#vr_conn}
연결에 성공하면 초록색이고, 그렇지 않으면 연결되지 않은 것입니다. 연결할 수 없으면 [여기를 참조하십시오](../../third_party_software_access/steamvr/README.md#vr_cannot_connect).

### 2. 요 리셋 (Yaw Reset) {#vr_yaw}
요 리셋을 할 때는 전신의 측면이 기울어지지 않아야 하며, 몸의 측면 축을 중심으로만 회전해야 합니다. 예를 들어 서 있을 때는 A-Pose를 유지하고, 앉을 때는 무릎이 정면을 향하게 하며, 누울 때는 몸이 일직선이 되도록 합니다. **팔 요 캘리브레이션은 별도의 “팔 요 각도 캘리브레이션” 스위치로 제어됩니다.** 이 스위치를 켜고 팔 출력 노드가 열려 있으면 요 캘리브레이션 시 팔의 요 각도도 함께 보정됩니다.

여기의 기능은 주로 요가 틀어진 뒤 다시 캘리브레이션할 때 사용합니다. 요가 틀어진 증상은 [여기](#head_angle_slant_behavior)를 참조하십시오. 캘리브레이션 후에도 계속 틀어져 있다면 다음 세 가지 요소를 고려하십시오:
   * 스트랩 자체가 틀어짐
   * **독립형 헤드셋의 가디언 경계 안에 있거나 경계를 벗어남**. 가디언 경계를 확장하거나 끌 수 있으며, 우선 확장하는 것을 권장합니다.
   * VRC Toolkit 같은 도구로 요 각도를 수정한 경우 0으로 재설정해야 합니다.

여기의 빠른 건너뛰기 스위치는 주로 요 캘리브레이션 시간을 줄이는 데 사용합니다. 켜지 않으면 시간 여유 안내가 제공되고, 켜면 안내 시간이 예약되지 않습니다.

### 3. 헤드셋 위치 정보 (Headset Position Information) {#vr_hmd}
여기에는 헤드셋 위치가 표시되며 단위는 CM입니다. 두 번째 데이터는 높이이고, 가장 오른쪽은 헤드셋 자체의 피치 각도입니다.

### 4. 발 미끄러짐 방지 (Anti Foot Slip) {#vr_antislip}
발 미끄러짐 방지를 끄면 신체 포인트 구동이 전적으로 헤드셋 위치를 따르며, 발바닥이 지면에 고정되지 않습니다. 따라서 기본 모드에서는 발 미끄러짐 현상이 반드시 나타나며, 신체 골격을 현실과 일치시키면 완화할 수 있습니다.

또한 캐릭터의 발바닥 높이가 약 20cm보다 크면 내부 계산이 자동으로 기본 모드로 전환됩니다. 발 미끄러짐 방지를 켜면 발바닥이 지면에 강제로 붙으며, 빠르지 않은 동작에서는 더 자연스럽게 표현되므로 일반적으로 격렬하지 않은 춤에 권장합니다.

### 5. 지면 충돌 IK (Ground Collision IK) {#vr_ground}
> 양발 불균형 문제를 조정하는 데 사용합니다. 예를 들어 앉은 뒤 한쪽 발은 지면에 있고 다른 쪽 발은 지면에서 2cm 높이에 있는 경우이며, 양발이 전환되는 과정의 상하 진동 문제도 완화할 수 있습니다.

### 6. 자동 중앙 정렬 (Auto Reset) {#vr_recenter}
여기의 자동 중앙 정렬은 사용자가 전신을 약 1초 동안 정지하면 트리거됩니다. 중앙 정렬 임계값은 현재 자세와 따라가기 모드(즉, 전적으로 헤드셋 위치에 따르는 모드) 자세에서의 가상 트래커 간 거리를 뜻합니다. 트래커의 거리가 중앙 정렬 임계값보다 크면 중앙 정렬이 트리거됩니다. 따라서 임계값이 너무 낮으면 중앙 정렬이 자주 발생하며, 트래커가 수시로 소폭 순간 이동하는 현상을 보게 됩니다.

중앙 정렬 후 트래커는 즉시 따라가기 모드의 위치로 중앙 정렬됩니다. 따라서 중앙 정렬 결과가 잘못되었다고 느껴지면 따라가기 모드로 전환해 확인해 보십시오. 요 각도 자체가 틀어졌거나 스트랩 자체가 틀어졌을 수 있습니다.

### 7. 가슴|허리 헤드셋 따라가기 (Chest | Waist Follow Headset) {#vr_follow}
 기본적으로 발 미끄러짐 방지 스위치가 켜져 있으면 모든 노드 위치는 헤드셋과 발바닥의 위치를 함께 사용하여 결정됩니다. 여기의 스위치를 켜면 가슴과 허리 노드의 위치는 헤드셋 위치에 의해서만 결정됩니다.

### 8. 가상 트래커 (Virtual Trackers) {#vr_vtracker}
 여기서는 표시할 가상 트래커를 제어하며 직접 구성할 수 있습니다. 예를 들어 기본적으로 팔이 켜져 있으며, 여기를 클릭해 팔 포인트를 끌 수 있습니다. VRC 모드를 켜면 상단 다리와 하단 다리의 센서를 병합하여 무릎 위치에 배치합니다. 플레이어는 실제 상황에 따라 켤지 여부를 선택할 수 있지만, VRC 모드를 켠다고 해서 VRC에서 더 좋은 결과가 보장되지는 않습니다. 여기의 옵션은 주로 가상 트래커를 VRC IK 계산 지점에 더 맞는 위치로 배치하기 위한 것이며, 효과가 더 좋다는 뜻은 아닙니다. VRC IK는 가상 골격이 실제 사람과 일치하는지 등 여러 요인의 영향을 받습니다.

### 9. 종료 시 자동 숨기기 (Hide on Off) {#vr_autohide}
 사용하지 않는 센서를 자동으로 숨깁니다. 다만 한 가지 특별한 경우가 있는데, 다리 노드 병합 기능을 사용하면 발바닥 센서는 숨김 기능에서 제외됩니다.

### 10. 다리 노드 병합 (Merge Leg Nodes) {#vr_legmerge}
 상단 다리와 하단 다리의 가상 센서를 무릎 관절로 병합합니다. 여기서는 VRC에서 기본적으로 권장하는 센서 관절 위치이기도 하지만, VRC 내부에서 표현 효과가 더 좋다는 의미는 아닙니다!

### 11. 위치 진단 (Positioning Diagnostics) {#vr_diag}
 트래커 위치 추적 효과를 판단하는 데 도움을 주는 기능입니다. 켜면 자신의 정면 앞에 새로운 가상 트래커 세트가 복제되며, 거리 단위는 cm이고 슬라이더로 거리를 조절할 수 있습니다. 가상 트래커를 보려면 SteamVR 기본 환경으로 전환하여 확인하는 것을 권장합니다! reborn이나 VRC 같은 서드파티 소프트웨어에서는 특수 모드가 아니면 일반적으로 가상 트래커가 보이지 않습니다.

### 12. 가상 지면 높이 (Virtual Ground Height) {#vr_floor}
 침대처럼 지면보다 높은 영역이나 지면보다 낮은 영역에서 사용할 때 가상 지면 높이를 조정하는 데 사용합니다. 그 밖의 경우에도 실제 상황에 맞게 설정할 수 있습니다. 예를 들어 일부 플레이어는 가상 지면 높이를 지면보다 약간 높은(3~5cm) 곳으로 설정하면 IK 계산 공간이 더 커져 전체 효과가 조금 더 좋아질 수 있습니다.

### 13. AI 엔진 (AI Engine) {#vr_ai}
 AI 엔진을 켜면 5포인트 모션 캡처를 지원합니다. 발목에 2개(발목 위 약 5cm 권장), 허벅지에 2개, 허리에 1개를 착용하는 것이 최소 포인트 착용 요구 사항입니다. 다른 포인트는 실제 상황에 따라 자유롭게 착용할 수 있으며, 착용하지 않으면 AI 모델이 발바닥과 가슴 노드의 방향을 예측합니다.

### 14. “제자리 이동 & 위치 교체” 기능 스위치 (In-place Locomotion & Replace Position) {#vr_loco}
 이 두 기능은 모두 rebocap 플러그인이 SteamVR 내부의 컨트롤러를 가로채는 방식으로 구현됩니다. `steam link`, `pico connect` 같은 공식 스트리밍 도구에는 영향을 주지 않지만, VD 스트리밍(VirtualDesktop)의 경우 VD 스트리밍이 컨트롤러 상태에서 핑거 트래킹 상태로 전환되지 않도록 합니다. 이 기능은 켜거나 끌 때마다 SteamVR을 재시작해야 적용됩니다.
 > 이 기능이 꺼져 있으면 제자리 이동 및 컨트롤러 위치 교체 기능을 사용할 수 없습니다.

### 15. 제자리 이동 기능 편집 영역 (In-place Locomotion Settings) {#vr_walk}
 이 기능은 위의 “제자리 이동 & 위치 교체” 기능 스위치를 켜야 사용할 수 있습니다. 이 기능은 제자리에서 이동할 때 컨트롤러의 조이스틱 데이터(왼손 조이스틱 또는 오른손 조이스틱을 직접 선택 가능)를 가로채고, 제자리 걸음을 통해 조이스틱 데이터를 시뮬레이션하여 제자리 걸음으로 게임 속 캐릭터가 걷게 합니다. 이 기능은 조이스틱으로 이동할 때 생기는 어지럼증을 꽤 완화해 줍니다(어느 정도 대뇌 피질을 속이는 효과). 제자리 걸음 동안 기본적으로 정면을 향해 걷고, 해당 조이스틱으로 걷는 방향을 제어할 수 있으며 예를 들어 뒤로 갈 수도 있습니다. 제자리 걸음 속도는 이동 배율을 조정하여 제어할 수 있고, 자신의 걸음 각속도도 전진 속도에 직접 영향을 줍니다.
 > 기본적으로 제자리 걸음 기능을 켜면 해당 컨트롤러의 조이스틱 기능이 비활성화되지만, 제자리 걸음이 감지되지 않을 때 조이스틱 기능을 복원하는 스위치를 추가했습니다. 다만 어지럼증이 생기기 쉬울 수 있습니다.

### 16. 팔 요 각도 캘리브레이션 (Calibrate Arm Yaw Angle) {#vr_armyaw}
 켜면 팔 노드가 열려 있을 때 요 캘리브레이션을 클릭하면 팔의 요 각도도 함께 보정됩니다. 요 캘리브레이션 중에는 팔을 대칭으로 배치하고 자연스럽게 겨드랑이에 붙이는 것을 권장합니다(가슴과 약 10~25도 각도 유지). 캘리브레이션 효과를 체감하며 팔 위치를 잡을 수 있습니다.

### 17. 컨트롤러 위치 교체 (Replace Controller Position) {#vr_replace}
 이 기능은 위의 “제자리 이동 & 위치 교체” 기능 스위치를 켜야 사용할 수 있습니다. 켜고 양손의 출력 노드를 함께 열면 rebocap 트래커의 포인트가 컨트롤러의 출력 포인트를 덮어쓰며, 이 과정에서 컨트롤러는 연결 상태를 유지해야 합니다. 이 기능의 핵심은 컨트롤러가 HMD 헤드셋의 시각적 사각지대에 있을 때 발생하는 위치 추적 상실 문제를 해결하는 것입니다.
 > 주의: 일부 컨트롤러의 레이 각도가 컨트롤러 방향과 일치하지 않는 경우가 있습니다. 이때는 `data/replace_controller_angle.txt` 파일을 수정하여 컨트롤러 보정 각도를 변경해야 합니다. 예를 들어 `pico` 컨트롤러는 25로 수정해야 하며(앞쪽으로 25도 회전하는 효과), T-Pose일 때의 컨트롤러 방향에 따라 수정할 수 있습니다. 수정할 때마다 현재 기능 버튼을 껐다 켜야 적용됩니다.

### 18. 가슴 두 번 탭 (Double-tap Chest, 고급 기능) {#vr_tap_chest}
 켜면 가슴 센서를 두 번 탭하여 요 캘리브레이션 기능을 트리거합니다.

 참고: 두 번 탭이란 센서를 두드리는 것을 뜻하며, 센서의 버튼을 두 번 누르는 것이 아닙니다! 버튼을 잘못 누르지 마십시오! 두드리는 간격은 최대 0.45초, 최소 0.2초이며 어느 정도 힘을 주어 두드려야 합니다. 또한 수면 중에는 오작동할 가능성이 있으므로 끄는 것을 권장합니다.

### 19. 허리 두 번 탭 (Double-tap Waist, 고급 기능) {#vr_tap_waist}
 사용법은 가슴 두 번 탭과 같으며, 두 번 탭하면 동작 캘리브레이션 기능이 트리거됩니다.

### VR 자동 높이 (VR Auto Height) {#vr_auto_height}
골격 섹션으로 이미 이전되었으며 기본적으로 켜져 있습니다. 여기의 자동 높이는 헤드셋 높이를 기반으로 개인의 키를 추산합니다. 다만 헤드셋의 키 측정은 개인의 환경에 영향을 받기 쉽고 헤드셋 측정 정밀도와도 관련이 있습니다. 현재 키 측정 계산 방식은 `height = headset * 1.05`입니다.

즉, 캘리브레이션 시 고개를 숙이거나 들면 키 측정에 영향을 줍니다. 일반적으로 키 측정 오차를 ±3cm 이내로 유지하도록 하며, 오차가 크면 헤드셋과 지면 사이의 거리를 캘리브레이션하는 것을 고려하십시오.

:::danger 측정 오차 안내

높이 측정 오차가 큰 것은 rebocap 장치와 전혀 관련이 없으며 rebocap 소프트웨어 자체와도 전혀 관련이 없습니다. rebocap은 헤드셋의 높이를 읽은 뒤 1.05 계수를 곱해 키를 추산할 뿐입니다. 오차가 크다면 일반적으로 독립형 헤드셋의 높이 측정 오차 때문입니다!!!

독립형 헤드셋의 측정 오차는 일반적으로 지면 높이를 캘리브레이션하면 해결할 수 있습니다. 그래도 오차가 크다면 주변 환경의 영향을 고려하십시오(독립형 헤드셋 측정은 일반적으로 카메라가 보는 환경을 기반으로 측정합니다). 방에서 비교적 넓고 탁 트인 장소를 찾으면 완화될 수 있습니다.

:::

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="모두 펼치기" data-collapse-label="접기, 항목별로 보기" aria-expanded="false">모두 펼치기</button></div>

<div class="rb-clear"></div>

:::info 이 버전(V02 Beta03.4.1)의 알려진 차이
다음 컨트롤은 이번 버전 소프트웨어에 이미 존재하지만 이 페이지에서 아직 항목별로 설명하지 않았으며, 추후 보완할 예정입니다:

* VR 패널 상단에 “고프레임률 모드 (High Frame Rate Mode)”와 “프레임률 제어 (Frame Rate Control)” (180 FPS 선택 가능)가 추가되었습니다.
* VR 패널 하단의 “탭 할당 (Tap Assignment)”과 “탭 규칙 관리 (Manage Tap Rules)”는 본문 18, 19번 항목의 두 번 탭 기능에 해당하며, 여기에서 할당된 탭 동작을 확인하고 조정할 수 있습니다.
:::

<br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>