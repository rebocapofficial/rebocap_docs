---
sidebar_position: 1
title: "Conexión"
---

Esta página describe los cuatro paneles de la pestaña «Conexión»: **Estado (Status)**, **Calibración general (General Calibration)**, **PC** y **VR**. La tercera columna se mostrará como `PC` o `SteamVR` según el modo de captura de movimiento.

**Cómo usar esta página:** haz clic en la **lista de funciones** de cada panel para ver su explicación; también puedes pulsar «Expandir todo» al final del panel para verlo todo de una vez. El `↻` de la esquina superior derecha de cada panel sirve para restablecer los parámetros de este panel a los valores predeterminados, y `?` sirve para abrir el documento de ayuda correspondiente al panel actual. Los botones del diagrama del panel cambian según el estado del dispositivo; prevalecerá lo que muestre el software.

:::info Versión aplicable
Esta página corresponde a **Rebocap V02 Beta03.4.1** (2026-12). Las diferencias con V01 y versiones anteriores se explican por separado en el interruptor correspondiente.
:::

| Panel | Para qué sirve |
| :--- | :--- |
| Estado | Conectar el receptor, ver el estado de conexión y cambiar el modo de captura de movimiento |
| Calibración general | Calibración de movimiento y parámetros clave durante la calibración |
| PC | Parámetros y controles de la captura de movimiento general de PC |
| VR | Parámetros y controles de la captura de movimiento de SteamVR |

<a id="status"></a>

## Panel de estado (Status)

<p class="rb-grid-lead">8 controles · haz clic en la lista de funciones para ver la explicación</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Diagrama del panel de estado">
<div class="rb-ui-head">
<span class="rb-ui-title">Estado</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Abrir el documento de ayuda">?</span></span>
</div>
<div class="rb-ui-status"><span class="rb-ui-pill">Conectado</span></div>
<div class="rb-ui-btn rb-ui-btn-disabled">Conectar</div>
<div class="rb-ui-btn">Apagar</div>
<div class="rb-ui-sub">Modo de captura</div>
<div class="rb-ui-seg"><span>PC</span><span class="is-on">VR</span></div>
<div class="rb-ui-row"><span>Ventana de registros</span><span class="rb-ui-row-end"><span class="rb-ui-trash" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg></span><span class="rb-ui-switch"><input id="rbui-st-log" type="checkbox" disabled aria-label="Ventana de registros"><label class="rb-ui-switch-ui" for="rbui-st-log"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>Ajustes avanzados</span><span class="rb-ui-switch"><input id="rbui-st-adv" type="checkbox" checked disabled aria-label="Ajustes avanzados"><label class="rb-ui-switch-ui" for="rbui-st-adv"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-btn">Cargar ajustes</div>
<div class="rb-ui-btn">Exportar ajustes</div>
<div class="rb-ui-btn">Restaurar valores</div>
<div class="rb-ui-help">Documento de ayuda</div>
</div>
<p class="rb-ui-hint">Diagrama: el estado de la interfaz depende del software.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#st_state">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Visualización de estado (Status Display)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Verde = conectado</span>
  </span>
</a>
<a class="rb-feature" href="#st_connect">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 7V3M15 7V3"></path><path d="M7 7h10v4a5 5 0 0 1-10 0z"></path><path d="M12 16v4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Botón de conexión (Connect Button)</span>
    <span class="rb-feature-state">Gris / blanco: dos estados</span>
  </span>
</a>
<a class="rb-feature" href="#st_power">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"></path><path d="M6.5 6.5a8 8 0 1 0 11 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Botón de apagado (Shutdown Button)</span>
    <span class="rb-feature-state">Apagar todo</span>
  </span>
</a>
<a class="rb-feature" href="#st_mode">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="7" width="8" height="10" rx="2"></rect><rect x="13" y="7" width="8" height="10" rx="2"></rect></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Modo de captura de movimiento (Motion Capture Mode)</span>
    <span class="rb-feature-state">Si VR no conecta, vuelve automáticamente a PC</span>
  </span>
</a>
<a class="rb-feature" href="#st_log">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Ventana de registros (Log Window)</span>
    <span class="rb-feature-state">Desactivado por defecto</span>
  </span>
</a>
<a class="rb-feature" href="#st_help">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-.9.7-1.7 1.2-1.7 2.4"></path><circle cx="12" cy="17" r=".8"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Documento de ayuda (Help Document)</span>
    <span class="rb-feature-state">Disponible en todos los paneles</span>
  </span>
</a>
<a class="rb-feature" href="#st_advanced">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="15" cy="7" r="2"></circle><circle cx="10" cy="17" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Ajustes avanzados (Advanced Settings)</span>
    <span class="rb-feature-state">Acceso a funciones avanzadas</span>
  </span>
</a>
<a class="rb-feature" href="#st_config">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16v12H4z"></path><path d="M4 7l3-3h10l3 3"></path><path d="M9 12h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Cargar / exportar / restaurar (Load / Export / Restore)</span>
    <span class="rb-feature-state">Operación avanzada</span>
  </span>
</a>
</div>
</div>

### 1. Visualización de estado (Status Display) {#st_state}

Indica el estado de conexión; si el icono está en verde, está conectado.

### 2. Botón de conexión (Connect Button) {#st_connect}

Si la fuente es gris, no se puede conectar, lo que indica que el receptor no está insertado; si es blanca, sí se puede conectar. Si tienes problemas de conexión, [consulta aquí](../../tutorial/connect_and_use#how_to_solve_cannot_connect).

### 3. Botón de apagado (Shutdown Button) {#st_power}

Haz clic para apagar todo. Si quieres apagar un sensor concreto, abre los detalles de ese sensor para apagarlo ([consulta aquí](../info#close_single_tracker)) o colócalo directamente en el estuche de carga para apagarlo ([consulta aquí](../../tutorial/hardware_check#hardware_button_instroction)).

### 4. Cambio de modo de captura de movimiento (Motion Capture Mode) {#st_mode}

Solo los usuarios que utilizan SteamVR necesitan cambiar al modo VR; para escenarios normales, como grabar animaciones o hacer transmisiones que no son de VR, basta con cambiar al modo PC.

Nota: si cambias al modo VR y VR no está conectado, volverá automáticamente al modo PC.

Si VR no se puede conectar, [consulta aquí](../../third_party_software_access/steamvr/README.md#vr_cannot_connect).

### 5. Interruptor de registros (Log Switch) {#st_log}

En el modo de vista previa 3D, el interruptor está disponible. Los registros no se muestran de forma predeterminada; el icono de la derecha sirve para borrarlos. Si [cierras la vista previa 3D](../view#how_to_close_3d_preview), los registros se muestran por defecto y no se pueden desactivar.

### 6. Botón de documento de ayuda (Help Document) {#st_help}

Haz clic para abrir el documento de ayuda correspondiente al panel actual.

### 7. Interruptor de ajustes avanzados (Advanced Settings) {#st_advanced}

Una vez activado, se mostrarán todas las funciones avanzadas, incluidas: exportar y cargar la configuración, reemplazar los pies por los hombros, la función de doble toque del sensor, la capacidad de sacar rastreadores virtuales de SteamVR desde el lado de `PC`, el cambio de canal de comunicación, la intensidad de emisión de señal, el ajuste de intensidad antimagnética, etc. **¡Antes de usar estas funciones, asegúrate de leer el documento de ayuda correspondiente!**

### 8. Cargar / exportar / restaurar valores predeterminados (Load / Export / Restore) {#st_config}

- **Cargar ajustes (Load Settings)**: lee un archivo de configuración exportado anteriormente.
- **Exportar ajustes (Export Settings)**: guarda toda la configuración actual en un archivo.
- **Restaurar valores predeterminados (Restore Defaults)**: devuelve toda la configuración a sus valores predeterminados.

Estas son operaciones avanzadas; antes de usarlas, se recomienda exportar primero una copia de seguridad de la configuración actual.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Expandir todo" data-collapse-label="Contraer y ver cada elemento" aria-expanded="false">Expandir todo</button></div>

<div class="rb-clear"></div>

<a id="calibrate"></a>

## Panel de calibración general (General Calibration)

<p class="rb-grid-lead">9 controles · haz clic en una tarjeta para ir a su explicación</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Diagrama del panel de calibración general (interactivo)">
<div class="rb-ui-head">
<span class="rb-ui-title">Calibración general</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Restaurar los valores predeterminados de este panel">↻</span><span class="rb-ui-act" title="Abrir el documento de ayuda">?</span></span>
</div>
<div class="rb-ui-btn">Calibración</div>
<div class="rb-ui-btn">Calibración avanzada</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-speed">
<label class="rb-ui-group-head" for="rbui-speed">Ajustes de velocidad de calibración</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-param"><span>Calibración adaptativa</span><span class="rb-ui-switch"><input id="rbui-autocal" type="checkbox" checked disabled aria-label="Calibración adaptativa"><label class="rb-ui-switch-ui" for="rbui-autocal"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>Espera del primer movimiento</span><span class="rb-ui-value">2.0 s</span></div>
<div class="rb-ui-param"><span>Espera de movimientos posteriores</span><span class="rb-ui-value">1.0 s</span></div>
<div class="rb-ui-param"><span>Duración de detección de reposo</span><span class="rb-ui-value">0.50 s</span></div>
<div class="rb-ui-param"><span>Umbral de ángulo de reposo</span><span class="rb-ui-value">8°</span></div>
</div>
</div>
</div>
<div class="rb-ui-cells">
<div class="rb-ui-cell"><span class="rb-ui-label">Ayuda magnética</span><span class="rb-ui-switch"><input id="rbui-geo" type="checkbox" checked disabled aria-label="Ayuda magnética"><label class="rb-ui-switch-ui" for="rbui-geo"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Modo antidemagnético</span><span class="rb-ui-switch"><input id="rbui-antimag" type="checkbox" disabled aria-label="Modo antidemagnético"><label class="rb-ui-switch-ui" for="rbui-antimag"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Suavizado de movimiento</span><span class="rb-ui-switch"><input id="rbui-smooth" type="checkbox" checked disabled aria-label="Suavizado de movimiento"><label class="rb-ui-switch-ui" for="rbui-smooth"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Calibración simétrica</span><span class="rb-ui-switch"><input id="rbui-sym" type="checkbox" checked disabled aria-label="Calibración simétrica"><label class="rb-ui-switch-ui" for="rbui-sym"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-advanced">
<label class="rb-ui-group-head" for="rbui-advanced">Ajustes avanzados</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-row"><span>IK de suelo</span><span class="rb-ui-switch"><input id="rbui-ground" type="checkbox" checked disabled aria-label="IK de suelo"><label class="rb-ui-switch-ui" for="rbui-ground"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Voz y tiempo de preparación en paralelo</span><span class="rb-ui-switch"><input id="rbui-voice" type="checkbox" disabled aria-label="Voz y tiempo de preparación en paralelo"><label class="rb-ui-switch-ui" for="rbui-voice"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>Tiempo de preparación</span><span class="rb-ui-value">4 s</span></div>
<div class="rb-ui-row"><span>Ignorar la caducidad de la caché de calibración</span><span class="rb-ui-switch"><input id="rbui-ignore" type="checkbox" disabled aria-label="Ignorar la caducidad de la caché de calibración"><label class="rb-ui-switch-ui" for="rbui-ignore"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Borrar la última caché de calibración</span><span class="rb-ui-value">Haz clic para ejecutar</span></div>
<div class="rb-ui-row"><span>Pies → hombros</span><span class="rb-ui-switch"><input id="rbui-shoulder" type="checkbox" disabled aria-label="Reemplazar los pies por los hombros"><label class="rb-ui-switch-ui" for="rbui-shoulder"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Configurar nodos de seis ejes</span><span class="rb-ui-value">Haz clic para expandir</span></div>
</div>
</div>
</div>
<div class="rb-ui-help">Documento de ayuda</div>
</div>
<p class="rb-ui-hint">Diagrama: los interruptores muestran el estado predeterminado y las secciones plegables se pueden abrir; prevalecerá lo que muestre el software.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#cal_btn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Calibración (Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Hay que hacerlo después de cada colocación</span>
  </span>
</a>
<a class="rb-feature" href="#cal_adv">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><path d="M12 8v8M8 12h8"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Calibración avanzada (Advanced Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Usar según sea necesario</span>
  </span>
</a>
<a class="rb-feature" href="#cal_speed">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"></path><circle cx="9" cy="8" r="2.2"></circle><circle cx="15" cy="16" r="2.2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Ajustes de velocidad de calibración (Calibration Speed Settings)<span class="rb-tag is-new">Nuevo</span></span>
    <span class="rb-feature-state">Plegado por defecto · se puede expandir</span>
  </span>
</a>
<a class="rb-feature" href="#cal_geo">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 7l7-4 7 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Ayuda magnética (Mag Assist)<span class="rb-tag is-old">V01: seis ejes</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Activado por defecto</span>
  </span>
</a>
<a class="rb-feature" href="#cal_antimag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Modo antidemagnético (Anti-magnetic Mode)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Desactivado por defecto</span>
  </span>
</a>
<a class="rb-feature" href="#cal_smooth">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 12c3-5 6 5 9 0s6 5 9 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Suavizado de movimiento (Motion Smoothing)<span class="rb-tag is-old">Antes: filtro</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Activado por defecto</span>
  </span>
</a>
<a class="rb-feature" href="#cal_sym">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Calibración simétrica (Symmetrical Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Activado por defecto</span>
  </span>
</a>
<a class="rb-feature" href="#cal_more">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Sección de ajustes avanzados (Advanced Settings)<span class="rb-tag is-new">4 nuevos</span></span>
    <span class="rb-feature-state">Plegado por defecto</span>
  </span>
</a>
<a class="rb-feature" href="#cal_reset">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6"></path><path d="M20 4v5h-5"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Restablecer y ayuda</span>
    <span class="rb-feature-state">General del panel</span>
  </span>
</a>
</div>
</div>

### 1. Calibración (Calibration) {#cal_btn}

La calibración general requiere adoptar tres posturas en orden: A-Pose, S-Pose y T-Pose, para establecer una referencia de orientación para todo el cuerpo. Hay que volver a calibrar cada vez que te colocas los sensores y cuando cambias de espacio; para los puntos clave del movimiento y los detalles de la calibración, [consulta aquí](../../tutorial/connect_and_use#pose_calibration).

Durante la calibración, el software te guía con indicaciones de voz y de progreso para cambiar de postura. Cuando oigas la indicación, mantén estable la siguiente postura, espera a que empiece la captura y respira con normalidad, sin jadear ni hacer ajustes repetidos.

Si la calibración falla, puede deberse a las siguientes causas:

* La forma de llevarlos puestos no corresponde al modo de colocación; [consulta aquí](../../tutorial/instroction_for_straps#follow_mode)
* Se han reemplazado puntos por error; [consulta aquí](../remap#tracker_replace)
* Problemas del controlador USB; [consulta aquí](../../tutorial/connect_and_use#how_to_solve_cannot_connect)

### 2. Calibración avanzada (Advanced Calibration) {#cal_adv}

En comparación con el botón de calibración, aquí se añade B-Pose, que se utiliza principalmente para calibrar el ángulo de guiñada de los nodos de la cabeza, el pecho y la cintura. El resto coincide con la función de `Calibración`.

### 3. Ajustes de velocidad de calibración (Calibration Speed Settings) {#cal_speed}

En el diagrama anterior, expande «Ajustes de velocidad de calibración» para ver estos cinco elementos.

Haz clic en «Ajustes de velocidad de calibración» para expandir este grupo de parámetros, que controla el ritmo de la calibración: cuánto se espera en cada postura y qué estado cuenta como «quieto».

**Calibración adaptativa (Adaptive Calibration)**, activada por defecto, determina cuándo se captura. Una vez activada, la calibración ya no avanza de forma mecánica con una cuenta atrás fija, sino que el software evalúa tu estado en tiempo real: cuando la postura está colocada y el cuerpo está básicamente estable, empieza a capturar los datos de esa postura; si sigues ajustándote y el cuerpo se mueve, la interfaz permanece en espera y emite un pitido «bi» hasta que te estabilizas. Así no se adelanta antes de que estés listo ni te hace esperar de más cuando ya lo estás.

Además de la calibración adaptativa, también puedes controlar manualmente el ritmo de la calibración:

| Parámetro | Valor predeterminado | Función | Cuándo ajustarlo |
| :--- | :--- | :--- | :--- |
| Calibración adaptativa | Activada | El software decide si estás estable; si lo estás, captura, y si no, sigue esperando | Normalmente, mantenerla activada |
| Espera del primer movimiento | 2.0 s | Tiempo de preparación antes de la primera postura | Auméntalo si te colocas despacio o necesitas buscar la posición |
| Espera de movimientos posteriores | 1.0 s | Tiempo de preparación antes de cambiar a la segunda y tercera postura | Puedes reducirlo cuando ya domines los movimientos |
| Duración de detección de reposo | 0.50 s | Cuánto tiempo seguido hay que permanecer quieto para considerarse «estable» | Puedes reducirlo si siempre te detecta como «aún en movimiento» |
| Umbral de ángulo de reposo | 8° | Amplitud de movimiento de postura permitida; si se supera, se considera que aún te mueves | Puedes aumentarlo si falla con un ligero balanceo |

Si la calibración se queda atascada una y otra vez en «esperando a que te estabilices», aumenta primero el umbral de ángulo de reposo y, después, considera acortar la duración de detección de reposo; estas dos opciones dan menos trabajo que volver a colocarte las correas.

### 4. Ayuda magnética (Mag Assist; en V01 y versiones anteriores, «modo de seis ejes») {#cal_geo}

**La ayuda magnética (Mag Assist)** determina si el ángulo de guiñada se corrige con el magnetómetro:

* **Activada** (por defecto): usa el magnetómetro para corregir la guiñada, no se desvía aunque se use mucho tiempo, pero el resultado se ve afectado por el campo magnético circundante.
* **Desactivada**: es el antiguo **modo de seis ejes**, no usa el magnetómetro, por lo que no le afecta en absoluto la interferencia magnética; a cambio, el giroscopio se desvía lentamente, lo que se manifiesta como una desviación del ángulo de guiñada tras un uso prolongado.

:::note Usuarios que actualizan desde versiones antiguas
En la versión V01 y anteriores del software, este interruptor se llamaba «modo de seis ejes» y su lógica era la contraria: entonces «activar el modo de seis ejes» significaba **no usar** el magnetómetro. En V02 se renombró a «ayuda magnética» y se activa por defecto: si quieres volver al antiguo modo de seis ejes, **desactiva** la «ayuda magnética».
:::

#### Manifestaciones concretas de la desviación del ángulo de guiñada (cuando la guiñada se desvía) {#head_angle_slant_behavior}

* De pie, si se desvía, por ejemplo el pecho, se produce una rotación sobre sí mismo.
* Al inclinarse hacia delante, la desviación se manifiesta así: te doblas hacia delante, pero acabas doblando hacia un lado.
* Tumbado, por ejemplo si mantienes las piernas en línea recta con el cuerpo, la desviación significa que las piernas forman un ángulo horizontal con el cuerpo; por ejemplo, ambas piernas se inclinan hacia la derecha.

Para evaluar el entorno magnético, [consulta aquí](../../QA/magnet)

### 5. Modo antidemagnético (Anti-magnetic Mode) {#cal_antimag}

- Si algunos puntos concretos del entorno magnético son deficientes, puedes activar el modo antidemagnético.
- Si quieres que el sensor responda más rápido ante ligeros balanceos del cuerpo, puedes activar el modo antidemagnético.
  > Por ejemplo, al balancearse de izquierda a derecha, el modo antidemagnético responde más rápido que el modo no antidemagnético; el modo no antidemagnético responde más despacio con balanceos pequeños, pero con balanceos grandes la diferencia es escasa.

:::info Cuándo desactivar el modo antidemagnético

* Para usuarios que bailan con movimientos amplios, se recomienda desactivar el modo antidemagnético, y tampoco se recomienda usar el modo de 6 ejes; a los usuarios que bailan se les recomienda hacerlo en un entorno con buen campo magnético.

&emsp;&emsp;&emsp;&emsp;Por supuesto, en el futuro también podríamos lanzar una versión profesional del sensor con un mejor rendimiento del giroscopio, que podría incluir un modo de baile de movimientos amplios sin magnetómetro. Permanece atento.
* Si el campo magnético general es muy caótico, por ejemplo, si hay un transformador cerca, si la habitación tiene altavoces grandes y la radiación del campo magnético abarca mucho espacio, o si se usa sobre una cama de muelles de hierro, se recomienda activar el modo de 6 ejes (es decir, desactivar la ayuda magnética).

:::

El interruptor antidemagnético lo recuerda el rastreador, es decir, cada vez que se activa o desactiva, el resultado se guarda en el rastreador y no en la configuración del software.

### 6. Suavizado de movimiento (Motion Smoothing; en versiones antiguas, «filtro») {#cal_smooth}

Sirve para suavizar el temblor del movimiento; por lo general se recomienda activarlo. Si notas que alguna parte sigue temblando bastante, comprueba lo siguiente:

* Comprueba primero si la colocación provoca el temblor, por ejemplo, si un rastreador queda suspendido
* Revisa el nivel antidemagnético; normalmente se recomienda fijarlo en 12. Si hay temblor, vuelve a ajustarlo a 12 y prueba de nuevo; para el ajuste, [consulta aquí](config#update_reject_mag_and_strenth)

### 7. Calibración simétrica (Symmetrical Calibration) {#cal_sym}

El interruptor de aquí solo tiene efecto en el momento de la calibración y sirve principalmente para eliminar el error de medición del ángulo de guiñada magnético (la medición del ángulo de guiñada magnético se obtiene a partir de los movimientos de calibración; esos movimientos tienen error y el propio campo magnético fluctúa, por lo que la medición también tiene error). Por lo general se recomienda activarlo [el modo de 6 ejes lo desactiva automáticamente]. Su función concreta es que, durante la calibración y a la misma altura horizontal, se promedia el ángulo de guiñada de los dos rastreadores izquierdo y derecho; por ejemplo, si la pierna superior izquierda en la dirección de pie actual mide un ángulo de guiñada de 10 grados y la pierna superior derecha mide 20, se usa una media de 15 grados.

Solo es necesario desactivarlo cuando ambas piernas están a la misma altura horizontal y la diferencia de dirección de guiñada magnética es grande; en general, si a la misma altura la diferencia de campo magnético es grande, indica que el entorno magnético es malo y se recomienda usar 6 ejes.

Sobre la evaluación del entorno magnético, [consulta aquí](../../QA/magnet)

### 8. Sección plegable de ajustes avanzados (Advanced Settings) {#cal_more}

En el diagrama anterior, expande «Ajustes avanzados» para ver este grupo (plegado por defecto).

Haz clic en el `⌄` del centro de la parte inferior del panel para expandirlo. Este grupo reúne elementos avanzados nuevos o incorporados en V02; está plegado por defecto y los usuarios normales no necesitan tocarlo.

* **IK de suelo (Ground IK)**: sirve para ajustar el desequilibrio de los dos pies, por ejemplo, cuando tras sentarse un pie está en el suelo y el otro está a 2 cm de altura; además, alivia la oscilación vertical durante el cambio de apoyo de los pies.
* **Voz y tiempo de preparación en paralelo (Voice and Preparation Time in Parallel)**: hace que la indicación de voz y el tiempo de preparación transcurran a la vez; desactivado por defecto.
* **Tiempo de preparación (Preparation Time)**: duración de la preparación antes de que empiece la calibración; 4 s por defecto.
* **Ignorar la caducidad de la caché de calibración (Ignore Calibration Cache Expiration)**: deja de comprobar si la caché de la última calibración ha caducado.
* **Borrar la última caché de calibración (Clear Last Calibration Cache)**: borra los datos de caché que dejó la última calibración. Si la calibración falla una y otra vez y ya confirmaste que la colocación y el campo magnético están bien, puedes borrar la caché una vez antes de calibrar.
* **Pies --> hombros (Feet --> Shoulders)**: función avanzada; al activarla, los pies se reemplazan automáticamente por los hombros, con el pie izquierdo correspondiente al hombro izquierdo y el pie derecho al hombro derecho. Tras activarla, debes activar `AI Engine`.
* **Configurar nodos de seis ejes (Configure Six-axis Nodes)**: al abrirlo puedes indicar qué puntos activan la función de seis ejes. Por defecto están todos activados; los puntos que desmarques usarán el modo no de seis ejes.

### 9. Restablecer y ayuda (Reset & Help) {#cal_reset}

Los dos iconos de la esquina superior derecha del panel: `↻` restablece los parámetros de este panel a los valores predeterminados y `?` abre el documento de ayuda del panel actual. En los paneles siguientes estos dos iconos tienen la misma función y no se volverá a explicar.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Expandir todo" data-collapse-label="Contraer y ver cada elemento" aria-expanded="false">Expandir todo</button></div>

<div class="rb-clear"></div>

<a id="cal_pc_panel"></a>

## Panel de PC (PC)

<p class="rb-grid-lead">8 controles · haz clic en la lista de funciones para ver la explicación</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Diagrama del panel de PC">
<div class="rb-ui-head">
<span class="rb-ui-title">PC</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Restaurar los valores predeterminados de este panel">↻</span><span class="rb-ui-act" title="Abrir el documento de ayuda">?</span></span>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Búfer de fotogramas</span><span class="rb-ui-switch"><input id="rbui-pc-buf" type="checkbox" checked disabled aria-label="Búfer de fotogramas"><label class="rb-ui-switch-ui" for="rbui-pc-buf"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Espejo izquierda-derecha</span><span class="rb-ui-switch"><input id="rbui-pc-mir" type="checkbox" checked disabled aria-label="Espejo izquierda-derecha"><label class="rb-ui-switch-ui" for="rbui-pc-mir"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Motor de IA</span><span class="rb-ui-row-end"><span class="rb-ui-select">with_foot</span><span class="rb-ui-switch"><input id="rbui-pc-ai" type="checkbox" checked disabled aria-label="Motor de IA"><label class="rb-ui-switch-ui" for="rbui-pc-ai"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>Restablecer origen</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Intervalo de restablecimiento automático</span><span class="rb-ui-value">0</span><span class="rb-ui-muted">min</span></span></div>
<div class="rb-ui-row"><span>Restablecer guiñada</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Omitir espera</span><span class="rb-ui-switch"><input id="rbui-pc-skip" type="checkbox" disabled aria-label="Omitir espera"><label class="rb-ui-switch-ui" for="rbui-pc-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Bloquear desplazamiento</span><span class="rb-ui-switch"><input id="rbui-pc-lockx" type="checkbox" disabled aria-label="Bloquear desplazamiento"><label class="rb-ui-switch-ui" for="rbui-pc-lockx"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Bloquear altura</span><span class="rb-ui-switch"><input id="rbui-pc-locky" type="checkbox" disabled aria-label="Bloquear altura"><label class="rb-ui-switch-ui" for="rbui-pc-locky"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Desplazamiento de posición (m)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span></span></div>
<div class="rb-ui-row"><span>Ángulo de guiñada (°)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">Congelar postura</span><span class="rb-ui-switch"><input id="rbui-pc-freeze" type="checkbox" disabled aria-label="Congelar postura"><label class="rb-ui-switch-ui" for="rbui-pc-freeze"><span class="rb-ui-knob"></span></label></span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>Salida VMC</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Puerto VMC</span><span class="rb-ui-value">39539</span><span class="rb-ui-switch"><input id="rbui-pc-vmc" type="checkbox" checked disabled aria-label="Salida VMC"><label class="rb-ui-switch-ui" for="rbui-pc-vmc"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>Escala VMC</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:60%"></span><span class="rb-ui-slider-knob" style="left:60%"></span></span><span class="rb-ui-value">1.000</span></div>
<div class="rb-ui-row"><span>Salida VR</span><span class="rb-ui-switch"><input id="rbui-pc-vrout" type="checkbox" disabled aria-label="Salida VR"><label class="rb-ui-switch-ui" for="rbui-pc-vrout"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-action">Iniciar grabación</div>
<div class="rb-ui-action rb-ui-muted">Detener grabación</div>
</div>
<div class="rb-ui-help">Documento de ayuda</div>
</div>
<p class="rb-ui-hint">Diagrama: el estado de la interfaz depende del software.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#pc_buffer">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16v12H4z"></path><path d="M4 10h16"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Búfer de fotogramas (Frame Buffering)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Activado por defecto</span>
  </span>
</a>
<a class="rb-feature" href="#pc_mirror">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Modo espejo (Mirror Mode)</span>
    <span class="rb-feature-state">Activar según necesidad</span>
  </span>
</a>
<a class="rb-feature" href="#pc_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"></rect><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Motor de IA (AI Engine)</span>
    <span class="rb-feature-state">with foot / no foot</span>
  </span>
</a>
<a class="rb-feature" href="#pc_transform">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M3 12h18"></path><path d="M12 3l-3 3M12 3l3 3M21 12l-3-3M21 12l-3 3"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Posición · orientación · postura (Position · Orientation · Pose)</span>
    <span class="rb-feature-state">Habitual en streaming / animación</span>
  </span>
</a>
<a class="rb-feature" href="#pc_output">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 12h12"></path><path d="M12 6l6 6-6 6"></path><path d="M20 5v14"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Salida de protocolo externo (External Protocol Output)</span>
    <span class="rb-feature-state">Integración con software de terceros</span>
  </span>
</a>
<a class="rb-feature" href="#pc_record">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Grabación y carga sin conexión (Recording & Offline Load)</span>
    <span class="rb-feature-state">fbx6 es el formato antiguo</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a4 4 0 0 0-4 4v10a4 4 0 0 0 8 0V7a4 4 0 0 0-4-4z"></path><path d="M9 9h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Doble toque de calibración · pecho (Double-tap Calibration · Chest)</span>
    <span class="rb-feature-state">Función avanzada</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 3h8v6H8z"></path><path d="M6 15a6 6 0 0 0 12 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Doble toque de calibración · cintura (Double-tap Calibration · Waist)</span>
    <span class="rb-feature-state">Función avanzada</span>
  </span>
</a>
</div>
</div>

Estos ajustes no afectan a los usuarios de VR; los usuarios de VR pueden saltarse esta sección.

### 1. Búfer de fotogramas (Frame Buffering) {#pc_buffer}

De forma predeterminada, el uso en PC mantiene dos fotogramas de búfer, unos 34 ms. El búfer mejora la estabilidad, por ejemplo, puede reducir la deriva; si solo haces captura de medio cuerpo, puedes desactivarlo para que el seguimiento sea más en tiempo real. El búfer de fotogramas no se activa de forma predeterminada cuando `AI Engine` está activado.

### 2. Modo espejo (Mirror Mode) {#pc_mirror}

Espejo izquierda-derecha; puede ser útil para streamers: funciona como un espejo, con izquierda y derecha invertidas.

### 3. Motor de IA (AI Engine) {#pc_ai}

> Una vez activado, el desplazamiento global del personaje y el contacto de los pies los determina el modelo de `AI`, en lugar de los algoritmos y estrategias tradicionales.

> La versión de `PC` del motor de IA admite dos modelos: uno con sensores en ambos pies (`with foot`) y otro en el que los pies pueden no llevar sensores (`no foot`).

> Si los pies no llevan sensores pero se elige el modelo `with foot`, como ese modelo necesita los datos de los sensores de los pies, cambiará automáticamente a `no foot`; el modo `no foot` también admite sensores en ambos pies.

### 4. Posición, orientación y postura (Position, Orientation & Pose) {#pc_transform}

- El origen de la captura de movimiento inercial tiende a derivar, por lo que puedes restablecerlo directamente (es decir, la posición inicial). Puedes configurar el intervalo de restablecimiento: por defecto, 0 minutos significa que no se restablece automáticamente; si lo ajustas a `n` minutos, el desplazamiento del personaje se restablece cada `n` minutos.

- También puedes bloquear el desplazamiento del personaje en el plano horizontal y en el plano vertical; estas dos funciones suelen ser necesarias para los usuarios de streaming.

- Puedes ajustar manualmente la posición de referencia del personaje y su orientación; por defecto es el origen. Es útil para usuarios de animación o streaming: por ejemplo, si la habitación de un streamer es pequeña y no puede colocarse en `T-Pose` mirando a la pantalla, puede cambiar la orientación del personaje después de completar la calibración de movimiento.

- Las posiciones siguen el orden `x y z`, en un sistema de coordenadas diestro, y representan el desplazamiento global. La dirección positiva de `x` apunta a la derecha de la pantalla, la de `y` hacia arriba del espacio y la de `z` desde el interior de la pantalla hacia el exterior; el valor máximo es 99.9 m. El ángulo representa la orientación del personaje.

- La congelación de postura (Pose Freeze) está pensada para streamers; sirve para fijar la postura y atender otras tareas incómodas sin exponer la postura. Al activar el interruptor, la postura se congela en el instante de activarlo; al desactivarlo, se vuelve al estado de captura de movimiento en tiempo real actual.

### 5. Salida de protocolo externo (External Protocol Output) {#pc_output}

**Salida VMC (VMC Output)**

Lo necesitan los usuarios del protocolo VMC. Si el software de terceros se conecta mediante el protocolo VMC, hay que activar la salida VMC.

- Después de desactivarla, puedes cambiar el número de puerto y volver a activarla.
- La escala VMC sirve principalmente para adaptar el esqueleto del personaje. Si el esqueleto impulsado en rebocap no coincide con el esqueleto de destino, provoca pies deslizándose, pies flotando o pies bajo el suelo, etc.; ajustar aquí puede mitigarlo. Pero si usas un modelo VRM, se recomienda encarecidamente cargar el modelo VRM y dejar este valor en 1.0; si usas otro modelo y quieres un mejor resultado, también se recomienda cargar el esqueleto. El esqueleto se puede exportar con el complemento de Blender; para los detalles de la exportación, consulta [Uso del complemento de Blender](../../plugins/blender#skeleton_export).

**Salida VR** (función avanzada)

> Una vez activada, si SteamVR está conectado, se emitirán automáticamente rastreadores virtuales a SteamVR. Si necesitas modificar los nodos de salida de los rastreadores, cambia temporalmente al panel `VR`, modifica la configuración de salida de VR y luego vuelve. Lo que se emite aquí es la posición de los puntos de seguimiento del esqueleto virtual actual y no se ve afectado por el visor.

> Estas son las instrucciones de la comunidad para usar SteamVR sin visor; el equipo oficial no asume ninguna responsabilidad por las consecuencias y son solo a título informativo. Solo están en chino; para otros idiomas, usa la función de traducción del navegador: https://forum.rebocap.site/t/vmt-rebocap/240

### 6. Grabación y carga sin conexión (Recording & Offline Load) {#pc_record}

**Función de grabación (Recording)**

> Los pasos básicos son: iniciar grabación → detener grabación → exportar movimiento. Aquí se pueden exportar 3 tipos: formatos fbx, bvh y dae. En el futuro se prevé admitir animaciones `MMD`.

> Entre ellos, fbx6 es el formato fbx tradicional; muchos programas modernos ya no admiten el formato fbx tradicional.

> El esqueleto FBX exportado es compatible con `Mixamo` y se puede importar directamente en `Blender` y otros programas 3D. La animación raíz y añadir `T-Pose` son opcionales: por defecto, la captura de movimiento mueve el nodo de la cadera; si es animación raíz, se mueve el nodo raíz. Además, si quieres que el inicio de la animación sea la postura `T-Pose` predeterminada, puedes activar esta opción.

> Si necesitas usar FBX para hacer animaciones, ten en cuenta que debes usar la información de rotación, no la dirección absoluta de los huesos del FBX exportado. Más adelante invitaremos a miembros de la comunidad a grabar videos sobre cómo usar datos de captura de movimiento para hacer animaciones.

<span id="offline-playback" class="legacy-anchor-alias" aria-hidden="true"></span>

**Carga sin conexión (Offline Load)**

> Uso: sirve para cargar y reproducir sin conexión los datos de grabación originales `.rebo_anim` exportados.

> Cómo se usa: haz clic en Carga sin conexión, selecciona el archivo de datos de grabación original y la animación empezará a reproducirse automáticamente, igual que en línea. Antes de cargar, puedes modificar el esqueleto del usuario, elegir si usar `IK`, si usar `AI Engine`, etc., y los cambios en los parámetros de captura de movimiento surten efecto en tiempo real.

> La velocidad de reproducción se puede ajustar, pero cambia la tasa de fotogramas de salida del SDK; actualmente no hay estrategia de muestreo ni de interpolación. Se puede pausar la reproducción, iniciarla, reproducir en bucle, etc. Al terminar la reproducción, el botón de control del estado de reproducción no actualiza el texto de estado; cuando quieras volver a reproducir, haz clic dos veces en el botón de control de reproducción.

> La animación grabada es a 60 fotogramas por segundo, por lo que puedes calcular el número de fotograma objetivo a partir del tiempo. Por ejemplo, si quieres ir al segundo 10.5, puedes ir al fotograma 630; al cambiar el número de fotograma, salta de inmediato.

:::info Sobre el uso de los datos predeterminados oficiales

Si quieres saber si tu propio software puede ser compatible o quieres ver el resultado, puedes usar los datos sin conexión. En esta etapa, los datos sin conexión son un video de baile; se recomienda cargar antes el esqueleto, cambiar a `AI Engine`, usar el modo `with foot` y activar `Ground IK`.

Como al grabar los datos el operador de captura de movimiento llevaba el sensor de la cintura en el abdomen y no en la cadera, se recomienda en los parámetros de captura de movimiento cambiar la flexibilidad de la cintura en los parámetros de `IK` a 1.3, el peso de IK a 1.4 y la flexión de las piernas a alrededor de 3.5.

:::

### 7. Doble toque de calibración: pecho (Double-tap Calibration – Chest) {#pc_tap_chest}

Una vez activado, el doble toque en el sensor puede activar la función; el doble toque en el pecho sirve para restablecer el origen.

Nota: el doble toque consiste en golpear el sensor, ¡no en pulsar dos veces el botón del sensor! ¡No pulses el botón por error! El intervalo máximo entre toques es de 0.45 s y el mínimo, de 0.2 s; hay que golpear con cierta fuerza.

### 8. Doble toque de calibración: cintura (Double-tap Calibration – Waist) {#pc_tap_waist}

Una vez activado, el doble toque en el sensor puede activar la función: el doble toque en el pecho sirve para restablecer el origen y el doble toque en la cintura sirve para activar la calibración de movimiento.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Expandir todo" data-collapse-label="Contraer y ver cada elemento" aria-expanded="false">Expandir todo</button></div>

<div class="rb-clear"></div>

<a id="vr_pannel"></a>

## Panel de VR (VR)

<p class="rb-grid-lead">20 controles · haz clic en la lista de funciones para ver la explicación</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Diagrama del panel de VR">
<div class="rb-ui-head">
<span class="rb-ui-title">SteamVR</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Restaurar los valores predeterminados de este panel">↻</span><span class="rb-ui-act" title="Abrir el documento de ayuda">?</span></span>
</div>
<div class="rb-ui-row"><span class="rb-ui-action-grow">Restablecer guiñada</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Omitir espera</span><span class="rb-ui-switch"><input id="rbui-vr-skip" type="checkbox" checked disabled aria-label="Omitir espera"><label class="rb-ui-switch-ui" for="rbui-vr-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>Modo de alta tasa de fotogramas</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-fps" type="checkbox" checked disabled aria-label="Modo de alta tasa de fotogramas"><label class="rb-ui-switch-ui" for="rbui-vr-fps"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Control de tasa de fotogramas</span><span class="rb-ui-select">180 FPS</span></span></div>
<div class="rb-ui-row"><span>Posición y ángulo del visor</span><span class="rb-ui-row-end"><span class="rb-ui-muted">100.0 0.0 0.0 (CM)</span><span class="rb-ui-value">0°</span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Prevenir deslizamiento de pies</span><span class="rb-ui-switch"><input id="rbui-vr-antislip" type="checkbox" disabled aria-label="Prevenir deslizamiento de pies"><label class="rb-ui-switch-ui" for="rbui-vr-antislip"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>IK de colisión con el suelo</span><span class="rb-ui-switch"><input id="rbui-vr-ground" type="checkbox" checked disabled aria-label="IK de colisión con el suelo"><label class="rb-ui-switch-ui" for="rbui-vr-ground"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Recentrado automático</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-recenter" type="checkbox" disabled aria-label="Recentrado automático"><label class="rb-ui-switch-ui" for="rbui-vr-recenter"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Umbral de recentrado</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:55%"></span><span class="rb-ui-slider-knob" style="left:55%"></span></span><span class="rb-ui-value">40</span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>Configurar nodos de SteamVR</span><span class="rb-ui-row-end"><span class="rb-ui-select">Haz clic para expandir y ver</span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Ocultar automáticamente al apagar</span><span class="rb-ui-switch"><input id="rbui-vr-autohide" type="checkbox" disabled aria-label="Ocultar automáticamente al apagar"><label class="rb-ui-switch-ui" for="rbui-vr-autohide"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Combinar nodos de piernas</span><span class="rb-ui-switch"><input id="rbui-vr-legmerge" type="checkbox" disabled aria-label="Combinar nodos de piernas"><label class="rb-ui-switch-ui" for="rbui-vr-legmerge"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Diagnóstico de posicionamiento</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-diag" type="checkbox" disabled aria-label="Diagnóstico de posicionamiento"><label class="rb-ui-switch-ui" for="rbui-vr-diag"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Distancia</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:40%"></span><span class="rb-ui-slider-knob" style="left:40%"></span></span><span class="rb-ui-value">100</span></span></div>
</div>
<div class="rb-ui-row"><span>Altura del suelo virtual</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">cm</span></span></div>
<div class="rb-ui-row"><span>Motor de IA</span><span class="rb-ui-switch"><input id="rbui-vr-ai" type="checkbox" checked disabled aria-label="Motor de IA"><label class="rb-ui-switch-ui" for="rbui-vr-ai"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-sub rb-ui-sub-left">Asignación de toques</div>
<div class="rb-ui-tap">
<span class="rb-ui-tap-item"><b>7 Pecho</b><em>VR · Restablecer guiñada</em></span>
<span class="rb-ui-tap-item"><b>0 Cintura</b><em>VR · Calibración de movimiento</em></span>
</div>
<div class="rb-ui-action">Gestionar reglas de toque</div>
<div class="rb-ui-help">Documento de ayuda</div>
</div>
<p class="rb-ui-hint">Diagrama: el estado de la interfaz depende del software.</p>
</div>
<div class="rb-feature-grid cols-2">
<a class="rb-feature" href="#vr_conn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Estado de conexión de SteamVR (SteamVR Connection Status)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Conexión correcta = verde</span>
  </span>
</a>
<a class="rb-feature" href="#vr_yaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Restablecer guiñada (Reset Yaw)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Si deriva, se restablece</span>
  </span>
</a>
<a class="rb-feature" href="#vr_hmd">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Información de posición del visor (Headset Position Info)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Unidad: cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_antislip">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Prevenir deslizamiento de pies (Anti-slip)</span>
    <span class="rb-feature-state">Recomendado para bailes no intensos</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ground">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">IK de colisión con el suelo (Ground Collision IK)</span>
    <span class="rb-feature-state">Corrige el desequilibrio de los pies</span>
  </span>
</a>
<a class="rb-feature" href="#vr_recenter">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Recentrado automático (Auto Recenter)</span>
    <span class="rb-feature-state">Se activa tras ~1 s quieto</span>
  </span>
</a>
<a class="rb-feature" href="#vr_follow">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Pecho / cintura siguen al visor (Chest / Waist Follow Headset)</span>
    <span class="rb-feature-state">Activar según necesidad</span>
  </span>
</a>
<a class="rb-feature" href="#vr_vtracker">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Puntos virtuales (Virtual Trackers)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Configurar según necesidad</span>
  </span>
</a>
<a class="rb-feature" href="#vr_autohide">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Ocultar automáticamente al apagar (Auto-hide on Shutdown)</span>
    <span class="rb-feature-state">Activar según necesidad</span>
  </span>
</a>
<a class="rb-feature" href="#vr_legmerge">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Combinar nodos de piernas (Merge Leg Nodes)</span>
    <span class="rb-feature-state">Posición recomendada en VRC</span>
  </span>
</a>
<a class="rb-feature" href="#vr_diag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Diagnóstico de posicionamiento (Positioning Diagnostics)</span>
    <span class="rb-feature-state">Ayuda al diagnóstico</span>
  </span>
</a>
<a class="rb-feature" href="#vr_floor">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Altura del suelo virtual (Virtual Floor Height)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>0 cm por defecto</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Motor de IA (AI Engine)</span>
    <span class="rb-feature-state">Admite captura de 5 puntos</span>
  </span>
</a>
<a class="rb-feature" href="#vr_loco">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Locomoción en el lugar y reemplazar posición (In-place Locomotion & Replace Position)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Interruptor principal</span>
  </span>
</a>
<a class="rb-feature" href="#vr_walk">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Configuración de locomoción en el lugar (In-place Locomotion Settings)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Requiere activar antes el interruptor principal</span>
  </span>
</a>
<a class="rb-feature" href="#vr_armyaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Calibrar guiñada de los brazos (Calibrate Arm Yaw)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Activar según necesidad</span>
  </span>
</a>
<a class="rb-feature" href="#vr_replace">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Reemplazar la posición del controlador (Replace Controller Position)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Requiere activar antes el interruptor principal</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Doble toque en el pecho (Double-tap Chest)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Función avanzada</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Doble toque en la cintura (Double-tap Waist)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Función avanzada</span>
  </span>
</a>
<a class="rb-feature" href="#vr_auto_height">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Altura automática de VR (VR Auto Height)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Activado por defecto</span>
  </span>
</a>
</div>
</div>

### 1. Indicador de estado de conexión de SteamVR (SteamVR Connection Status) {#vr_conn}
Si la conexión se realiza correctamente, se muestra en verde; de lo contrario, no está conectado. Si no se puede conectar, [consulta aquí](../../third_party_software_access/steamvr/README.md#vr_cannot_connect)

### 2. Restablecer guiñada (Reset Yaw) {#vr_yaw}
Al restablecer la guiñada, asegúrate de que todo el cuerpo no tenga inclinación lateral; solo se debe girar alrededor del eje lateral del cuerpo. Por ejemplo, de pie, mantén una postura A (A-pose); sentado, mantén las rodillas apuntando hacia delante; tumbado, mantén el cuerpo en línea recta. **La calibración de guiñada de los brazos la controla un interruptor independiente, «Calibrar guiñada de los brazos»**; si ese interruptor está activado y los nodos de salida de los brazos están abiertos, la calibración de guiñada también corrige el ángulo de guiñada de los brazos.

La función de aquí sirve principalmente para calibrar cuando la guiñada se desvía; las manifestaciones de una guiñada desviada se muestran [aquí](#head_angle_slant_behavior). Si después de calibrar sigues notando desviación, ten en cuenta estos tres factores:
   * La correa está torcida.
   * **Estás dentro o fuera del límite de seguridad del visor independiente**: puedes ampliar el límite de seguridad o desactivarlo; se recomienda ampliarlo primero.
   * Has modificado el ángulo de guiñada con algo como vrc toolkit; hay que restablecerlo a 0.

El interruptor de omisión rápida de aquí sirve principalmente para acortar el tiempo de calibración de guiñada; si está desactivado, se muestra un aviso con el tiempo de espera, y si está activado, no se deja ese tiempo de aviso.

### 3. Información de posición del visor (Headset Position Info) {#vr_hmd}
Aquí se muestra la posición del visor, en CM; el segundo dato es la altura y el de más a la derecha es el ángulo de cabeceo del propio visor.

### 4. Prevenir deslizamiento de pies (Anti-slip) {#vr_antislip}
Con «Prevenir deslizamiento de pies» desactivado, los puntos del cuerpo se guían completamente por la posición del visor y no hay pies fijos al suelo. Por tanto, en el modo predeterminado siempre habrá deslizamiento de pies; que el esqueleto del cuerpo coincida con el real puede mitigarlo.

Además, cuando la altura de las plantas de los pies del personaje supera unos 20 cm, el cálculo interno también cambia automáticamente al modo predeterminado. Al activar «Prevenir deslizamiento de pies», las plantas de los pies se adhieren obligatoriamente al suelo, con un resultado más natural en movimientos no muy rápidos; en general se recomienda para bailes no intensos.

### 5. IK de colisión con el suelo (Ground Collision IK) {#vr_ground}
> Sirve para ajustar el desequilibrio de los dos pies, por ejemplo, cuando tras sentarse un pie está en el suelo y el otro está a 2 cm de altura; además, alivia la oscilación vertical durante el cambio de apoyo de los pies.

### 6. Función de recentrado automático (Auto Recenter) {#vr_recenter}
El recentrado automático de aquí se activa cuando el usuario lleva todo el cuerpo quieto alrededor de 1 segundo. El umbral de recentrado es la distancia de los rastreadores virtuales entre la postura actual y la postura del modo de seguimiento (es decir, la que se basa completamente en la posición del visor); si la distancia de algún rastreador supera el umbral de recentrado, se activa el recentrado. Por eso, si el umbral es muy bajo, el recentrado ocurrirá con frecuencia y se verá que los rastreadores hacen pequeños saltos instantáneos a menudo.

Tras el recentrado, los rastreadores vuelven de inmediato a la posición del modo de seguimiento. Por eso, si el resultado del recentrado no es correcto, puedes cambiar al modo de seguimiento para comprobarlo; puede que el ángulo de guiñada esté torcido o que la correa esté torcida.

### 7. Pecho y cintura siguen al visor (Chest / Waist Follow Headset) {#vr_follow}
 De forma predeterminada, si el interruptor «Prevenir deslizamiento de pies» está activado, la posición de todos los nodos se determina de forma conjunta a partir de la posición del visor y de las plantas de los pies; al activar el interruptor de aquí, la posición de los nodos del pecho y la cintura se determina solo por la posición del visor.

### 8. Puntos virtuales (Virtual Trackers) {#vr_vtracker}
 Aquí se controla qué rastreadores virtuales se muestran y se pueden configurar. Por ejemplo, los brazos están activados por defecto; puedes hacer clic aquí para desactivar los puntos de los brazos. Si activas el modo VRC, los sensores de la pierna superior y la pierna inferior se combinan y se colocan en la posición de la rodilla; los jugadores pueden elegir si activarlo según su situación. Activar el modo VRC no garantiza que se vea mejor en VRC; estas opciones sirven principalmente para colocar los rastreadores virtuales en posiciones que se ajusten mejor a los puntos de cálculo de VRC IK, pero no significa que el resultado vaya a ser mejor. VRC IK se ve afectado por muchos factores, como si el esqueleto virtual coincide con la persona real.

### 9. Ocultar automáticamente al apagar (Auto-hide on Shutdown) {#vr_autohide}
 Oculta automáticamente los sensores que no se usan, pero hay una excepción: si usas la función de combinar nodos de piernas, los sensores de las plantas de los pies quedan exentos de la ocultación.

### 10. Combinar nodos de piernas (Merge Leg Nodes) {#vr_legmerge}
 Combina los sensores virtuales de la pierna superior e inferior en la articulación de la rodilla; esta es también la posición de articulación de sensores recomendada por defecto en VRC, ¡pero no significa que se vea mejor dentro de VRC!

### 11. Diagnóstico de posicionamiento (Positioning Diagnostics) {#vr_diag}
 La función ayuda a evaluar el posicionamiento de los rastreadores. Al activarla, se duplica un nuevo conjunto de rastreadores virtuales directamente delante de ti; la unidad de distancia es cm y la distancia se puede ajustar con el control deslizante. Si quieres ver los rastreadores virtuales, ¡se recomienda cambiar a la escena predeterminada de steamVR para verlos! En software de terceros como reborn o VRC, normalmente los rastreadores virtuales no son visibles salvo en modos especiales.

### 12. Altura del suelo virtual (Virtual Floor Height) {#vr_floor}
 Sirve para ajustar la altura del suelo virtual cuando se usa en la cama u otras zonas más altas que el suelo, o en zonas más bajas que el suelo original. En otros casos también puedes configurarlo según la situación real; por ejemplo, algunos jugadores pueden poner la altura del suelo virtual un poco por encima del suelo (alrededor de 3~5 cm), con lo que el espacio de cálculo de IK es mayor y el resultado general suele ser algo mejor.

### 13. Motor de IA (AI Engine) {#vr_ai}
 Al activar el motor de IA se admite la captura de movimiento de 5 puntos: dos puntos en los tobillos (recomendado unos 5 cm por encima del tobillo), dos en los muslos y uno en la cintura; este es el requisito mínimo de puntos. Los demás puntos puedes colocarlos según la situación real; si no se colocan, el modelo de IA predecirá la dirección de los nodos de las plantas de los pies y del pecho.

### 14. Interruptor de «Locomoción en el lugar y reemplazar posición» (In-place Locomotion & Replace Position) {#vr_loco}
 Ambas funciones están implementadas en el complemento de rebocap interceptando los controladores internos de steamvr; no afectan a herramientas de transmisión oficiales como `steam link` o `pico connect`, pero con la transmisión VD (VirtualDesktop) harán que VD no pueda pasar del estado de controladores al de seguimiento de dedos. Cada vez que se activa o desactiva esta función, hace falta reiniciar SteamVR para que surta efecto.
 > Si esta función está desactivada, no se pueden usar las funciones de locomoción en el lugar ni de reemplazar la posición del controlador.

### 15. Área de configuración de locomoción en el lugar (In-place Locomotion Settings) {#vr_walk}
 Esta función requiere obligatoriamente activar el interruptor de función, es decir, el interruptor «Locomoción en el lugar y reemplazar posición» de arriba. Su función es que, durante la locomoción en el lugar, secuestra los datos del joystick del controlador (puedes elegir el joystick izquierdo o el derecho) y, mediante pasos en el sitio, simula datos de joystick para que el personaje del juego camine dando pasos en el sitio. Esta función alivia bastante el mareo al caminar con joystick (tiene cierto efecto de engaño a la corteza cerebral). Durante los pasos en el sitio, por defecto se camina hacia delante; el joystick correspondiente puede controlar la dirección de la marcha, por ejemplo, retroceder. La velocidad de los pasos en el sitio se regula ajustando el multiplicador de movimiento, y la velocidad angular de tus propios pasos también influye directamente en la velocidad de avance.
 > De forma predeterminada, una vez activada la función de pasos en el sitio, el joystick del controlador correspondiente deja de funcionar, pero hemos añadido un interruptor que restaura la función del joystick cuando no se detectan pasos en el sitio; sin embargo, puede provocar mareo fácilmente.

### 16. Calibrar guiñada de los brazos (Calibrate Arm Yaw) {#vr_armyaw}
 Una vez activado, si los nodos de los brazos están activados, al hacer clic en la calibración de guiñada también se corregirá el ángulo de guiñada de los brazos. Durante la calibración de guiñada se recomienda colocar los brazos de forma simétrica, naturalmente pegados a las axilas (con un ángulo de unos 10~25 grados respecto al pecho); puedes colocar los brazos a tu gusto sintiendo el resultado de la calibración.

### 17. Reemplazar la posición del controlador (Replace Controller Position) {#vr_replace}
 Esta función requiere obligatoriamente activar el interruptor de función, es decir, el interruptor «Locomoción en el lugar y reemplazar posición» de arriba. Una vez activada, si también están abiertos los nodos de salida de ambas manos, los puntos de los rastreadores de rebocap se superpondrán a los puntos de salida de los controladores; durante este proceso, los controladores deben permanecer conectados. La función principal es resolver la pérdida de posicionamiento de los controladores cuando están en el punto ciego visual del visor HMD.
 > Nota: en algunos controladores, el ángulo del rayo no coincide con la dirección del mando; en ese caso hay que modificar el archivo `data/replace_controller_angle.txt` para cambiar el ángulo de compensación del controlador. Por ejemplo, en los controladores `pico` hay que cambiarlo a 25 (el efecto correspondiente es girar 25 grados hacia delante); se puede modificar según la orientación del mando en Tpose. Después de cada cambio, desactiva y vuelve a activar el botón de esta función para que surta efecto.

### 18. Doble toque en el pecho (Double-tap Chest; función avanzada) {#vr_tap_chest}
 Una vez activado, el doble toque en el sensor del pecho sirve para activar la función de calibración de guiñada.

 Nota: el doble toque consiste en golpear el sensor, ¡no en pulsar dos veces el botón del sensor! ¡No pulses el botón por error! El intervalo máximo entre toques es de 0.45 s y el mínimo, de 0.2 s; hay que golpear con cierta fuerza. Además, durante el sueño cabe la posibilidad de activarlo por error, por lo que se recomienda desactivarlo.

### 19. Doble toque en la cintura (Double-tap Waist; función avanzada) {#vr_tap_waist}
 Se usa igual que el doble toque en el pecho; el doble toque activa la función de calibración de movimiento.

### Altura automática de VR (VR Auto Height) {#vr_auto_height}
Se ha migrado a la sección de esqueleto y está activada por defecto. La altura automática de aquí calcula la estatura personal a partir de la altura del visor. Pero la medición de altura del visor se ve fácilmente afectada por el entorno personal y también depende de la precisión de medición del visor. El método de cálculo actual de la estatura medida es: `height = headset * 1.05`.

Es decir, agachar o levantar la cabeza durante la calibración afecta a la medición de estatura; en general, conviene mantener el error de medición de estatura dentro de ±3 cm. Si el error es grande, considera calibrar la distancia del visor al suelo.

:::danger Explicación del error de medición

Un error grande en la medición de altura no tiene nada que ver con el dispositivo rebocap ni con el propio software de rebocap: rebocap solo lee la altura del visor y la multiplica por un coeficiente de 1.05 para calcular la estatura. Si el error es grande, ¡normalmente es causado por un error de medición de altura del visor independiente!

El error de medición del visor independiente normalmente se soluciona calibrando la altura del suelo. Si sigue habiendo un error grande, considera la influencia del entorno cercano (la medición del visor independiente se basa principalmente en el entorno que ven sus cámaras); encontrar una zona relativamente despejada de la habitación puede aliviar el problema.

:::

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Expandir todo" data-collapse-label="Contraer y ver cada elemento" aria-expanded="false">Expandir todo</button></div>

<div class="rb-clear"></div>

:::info Diferencias conocidas de esta versión (V02 Beta03.4.1)
Los siguientes controles ya aparecen en esta versión del software, pero esta página aún no los detalla uno a uno; se completarán más adelante:

* En la parte superior del panel VR se añadieron «Modo de alta tasa de fotogramas» y «Control de tasa de fotogramas» (180 FPS opcional).
* En la parte inferior del panel VR, «Asignación de toques» y «Gestionar reglas de toque» corresponden a las funciones de doble toque de los puntos 18 y 19 de este artículo; allí se pueden ver y ajustar las acciones de toque ya asignadas.
:::

<br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>