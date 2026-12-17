---
sidebar_position: 1
title: "Connexion"
---

Cette page décrit les quatre panneaux de l'onglet « Connexion » : **Statut**, **Calibrage général**, **PC** et **VR**. La troisième colonne s'affiche en `PC` ou `SteamVR` selon le mode de capture de mouvement.

**Comment utiliser cette page :** cliquez sur la **liste des fonctions** de chaque panneau pour voir l'explication correspondante ; vous pouvez aussi cliquer sur « Tout développer » à la fin de ce panneau pour tout lire d'un coup. Le `↻` en haut à droite de chaque panneau sert à restaurer les valeurs par défaut de ce panneau, le `?` à ouvrir la documentation d'aide du panneau en cours. Les boutons du schéma du panneau varient selon l'état de l'appareil ; en cas de différence, référez-vous au logiciel.

:::info Version applicable
Cette page correspond à **Rebocap V02 Beta03.4.1** (2026-12). Les points différents par rapport à la V01 et aux versions antérieures sont expliqués séparément à l'interrupteur concerné.
:::

| Panneau | Rôle |
| :--- | :--- |
| Statut | Connecter le récepteur, afficher l'état de connexion, basculer le mode de capture |
| Calibrage général | Calibrage des mouvements et paramètres clés lors du calibrage |
| PC | Paramètres et contrôle de la capture de mouvement PC générale |
| VR | Paramètres et contrôle de la capture de mouvement SteamVR |

<a id="status"></a>

## Panneau Statut

<p class="rb-grid-lead">8 contrôles · cliquez sur la liste des fonctions pour voir l'explication</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Schéma du panneau Statut">
<div class="rb-ui-head">
<span class="rb-ui-title">Statut</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Ouvrir la documentation d'aide">?</span></span>
</div>
<div class="rb-ui-status"><span class="rb-ui-pill">Connecté</span></div>
<div class="rb-ui-btn rb-ui-btn-disabled">Connecter</div>
<div class="rb-ui-btn">Éteindre</div>
<div class="rb-ui-sub">Mode de capture</div>
<div class="rb-ui-seg"><span>PC</span><span class="is-on">VR</span></div>
<div class="rb-ui-row"><span>Journal</span><span class="rb-ui-row-end"><span class="rb-ui-trash" aria-hidden="true"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg></span><span class="rb-ui-switch"><input id="rbui-st-log" type="checkbox" disabled aria-label="Fenêtre de journal"><label class="rb-ui-switch-ui" for="rbui-st-log"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>Paramètres avancés</span><span class="rb-ui-switch"><input id="rbui-st-adv" type="checkbox" checked disabled aria-label="Paramètres avancés"><label class="rb-ui-switch-ui" for="rbui-st-adv"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-btn">Charger les paramètres</div>
<div class="rb-ui-btn">Exporter les paramètres</div>
<div class="rb-ui-btn">Restaurer les défauts</div>
<div class="rb-ui-help">Documentation d'aide</div>
</div>
<p class="rb-ui-hint">Schéma : l'état de l'interface dépend du logiciel.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#st_state">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Affichage du statut (Status)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Vert = connecté</span>
  </span>
</a>
<a class="rb-feature" href="#st_connect">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9 7V3M15 7V3"></path><path d="M7 7h10v4a5 5 0 0 1-10 0z"></path><path d="M12 16v4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Bouton Connecter (Connect)</span>
    <span class="rb-feature-state">Deux états : gris / blanc</span>
  </span>
</a>
<a class="rb-feature" href="#st_power">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v8"></path><path d="M6.5 6.5a8 8 0 1 0 11 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Bouton d'arrêt (Power Off)</span>
    <span class="rb-feature-state">Éteint tout</span>
  </span>
</a>
<a class="rb-feature" href="#st_mode">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="3" y="7" width="8" height="10" rx="2"></rect><rect x="13" y="7" width="8" height="10" rx="2"></rect></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Mode de capture (Mocap Mode)</span>
    <span class="rb-feature-state">Sans VR, retour auto au PC</span>
  </span>
</a>
<a class="rb-feature" href="#st_log">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Fenêtre de journal (Log Window)</span>
    <span class="rb-feature-state">Désactivé par défaut</span>
  </span>
</a>
<a class="rb-feature" href="#st_help">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-.9.7-1.7 1.2-1.7 2.4"></path><circle cx="12" cy="17" r=".8"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Documentation d'aide (Help)</span>
    <span class="rb-feature-state">Dans chaque panneau</span>
  </span>
</a>
<a class="rb-feature" href="#st_advanced">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"></path><circle cx="15" cy="7" r="2"></circle><circle cx="10" cy="17" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Paramètres avancés (Advanced Settings)</span>
    <span class="rb-feature-state">Accès aux fonctions avancées</span>
  </span>
</a>
<a class="rb-feature" href="#st_config">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16v12H4z"></path><path d="M4 7l3-3h10l3 3"></path><path d="M9 12h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Charger / Exporter / Restaurer les défauts (Load / Export / Restore Defaults)</span>
    <span class="rb-feature-state">Opérations avancées</span>
  </span>
</a>
</div>
</div>

### 1. Affichage du statut (Status) {#st_state}

Indique l'état de connexion : l'icône est verte lorsque la connexion est établie.

### 2. Bouton Connecter (Connect) {#st_connect}

Si le texte est gris, la connexion est impossible : cela signifie que le récepteur n'est pas inséré ; s'il est blanc, la connexion est possible. En cas de problème de connexion, [voir ici](../../tutorial/connect_and_use#how_to_solve_cannot_connect).

### 3. Bouton d'arrêt (Power Off) {#st_power}

Cliquez pour tout éteindre. Pour éteindre un capteur en particulier, ouvrez ses détails et éteignez-le ([voir ici](../info#close_single_tracker)), ou placez-le directement dans le boîtier de charge pour l'éteindre ([voir ici](../../tutorial/hardware_check#hardware_button_instroction)).

### 4. Changement du mode de capture (Mocap Mode) {#st_mode}

Seuls les utilisateurs de SteamVR ont besoin de passer en mode VR ; pour les usages ordinaires, comme l'enregistrement d'animations ou la diffusion en direct non VR, il suffit de passer en mode PC.

Remarque : après le passage en mode VR, si la VR n'est pas connectée, le logiciel revient automatiquement en mode PC.

Si la VR ne parvient pas à se connecter, [voir ici](../../third_party_software_access/steamvr/README.md#vr_cannot_connect).

### 5. Interrupteur du journal (Log) {#st_log}

En mode Aperçu 3D, l'interrupteur est disponible ; par défaut, le journal n'est pas affiché et l'icône à droite sert à l'effacer. Si l'[aperçu 3D est fermé](../view#how_to_close_3d_preview), le journal s'affiche par défaut et ne peut pas être masqué.

### 6. Bouton Documentation d'aide (Help) {#st_help}

Cliquez pour ouvrir la documentation d'aide correspondant au panneau en cours.

### 7. Interrupteur Paramètres avancés (Advanced Settings) {#st_advanced}

Une fois activé, toutes les fonctions avancées sont affichées, notamment : l'export et le chargement de la configuration, le remplacement des capteurs de pieds par les épaules, la fonction de double tapotement du capteur, la capacité d'émettre des trackers virtuels SteamVR côté `PC`, la modification du canal de communication, la puissance du signal émis, la modification de l'intensité anti-magnétique, etc. **Avant d'utiliser ces fonctions, lisez impérativement la documentation d'aide correspondante !**

### 8. Charger / Exporter / Restaurer les valeurs par défaut (Load / Export / Restore Defaults) {#st_config}

- **Charger les paramètres (Load Settings)** : lit un fichier de configuration précédemment exporté.
- **Exporter les paramètres (Export Settings)** : enregistre toute la configuration actuelle dans un fichier.
- **Restaurer les valeurs par défaut (Restore Defaults)** : remet toute la configuration à ses valeurs d'origine.

Ces opérations sont avancées ; avant de les utiliser, il est conseillé d'exporter d'abord une sauvegarde de la configuration actuelle.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Tout développer" data-collapse-label="Réduire, voir par élément" aria-expanded="false">Tout développer</button></div>

<div class="rb-clear"></div>

<a id="calibrate"></a>

## Panneau Calibrage général

<p class="rb-grid-lead">9 contrôles · cliquez sur une carte pour accéder à son explication</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Schéma du panneau Calibrage général (cliquable)">
<div class="rb-ui-head">
<span class="rb-ui-title">Calibrage général</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Restaurer les valeurs par défaut de ce panneau">↻</span><span class="rb-ui-act" title="Ouvrir la documentation d'aide">?</span></span>
</div>
<div class="rb-ui-btn">Calibrage</div>
<div class="rb-ui-btn">Calibrage avancé</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-speed">
<label class="rb-ui-group-head" for="rbui-speed">Vitesse de calibrage</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-param"><span>Calibrage adaptatif</span><span class="rb-ui-switch"><input id="rbui-autocal" type="checkbox" checked disabled aria-label="Calibrage adaptatif"><label class="rb-ui-switch-ui" for="rbui-autocal"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>Attente 1re action</span><span class="rb-ui-value">2.0 s</span></div>
<div class="rb-ui-param"><span>Attente actions suivantes</span><span class="rb-ui-value">1.0 s</span></div>
<div class="rb-ui-param"><span>Durée d'immobilité</span><span class="rb-ui-value">0.50 s</span></div>
<div class="rb-ui-param"><span>Seuil d'immobilité</span><span class="rb-ui-value">8°</span></div>
</div>
</div>
</div>
<div class="rb-ui-cells">
<div class="rb-ui-cell"><span class="rb-ui-label">Assistance magnétique</span><span class="rb-ui-switch"><input id="rbui-geo" type="checkbox" checked disabled aria-label="Assistance magnétique"><label class="rb-ui-switch-ui" for="rbui-geo"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Mode anti-magnétique</span><span class="rb-ui-switch"><input id="rbui-antimag" type="checkbox" disabled aria-label="Mode anti-magnétique"><label class="rb-ui-switch-ui" for="rbui-antimag"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Lissage des mouvements</span><span class="rb-ui-switch"><input id="rbui-smooth" type="checkbox" checked disabled aria-label="Lissage des mouvements"><label class="rb-ui-switch-ui" for="rbui-smooth"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-cell"><span class="rb-ui-label">Calibrage symétrique</span><span class="rb-ui-switch"><input id="rbui-sym" type="checkbox" checked disabled aria-label="Calibrage symétrique"><label class="rb-ui-switch-ui" for="rbui-sym"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-group">
<input class="rb-ui-cb" type="checkbox" id="rbui-advanced">
<label class="rb-ui-group-head" for="rbui-advanced">Paramètres avancés</label>
<div class="rb-ui-group-body">
<div class="rb-ui-params">
<div class="rb-ui-row"><span>IK au sol</span><span class="rb-ui-switch"><input id="rbui-ground" type="checkbox" checked disabled aria-label="IK au sol"><label class="rb-ui-switch-ui" for="rbui-ground"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Voix et préparation en parallèle</span><span class="rb-ui-switch"><input id="rbui-voice" type="checkbox" disabled aria-label="Voix et temps de préparation en parallèle"><label class="rb-ui-switch-ui" for="rbui-voice"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-param"><span>Temps de préparation</span><span class="rb-ui-value">4 s</span></div>
<div class="rb-ui-row"><span>Ignorer l'expiration du cache</span><span class="rb-ui-switch"><input id="rbui-ignore" type="checkbox" disabled aria-label="Ignorer l'expiration du cache de calibrage"><label class="rb-ui-switch-ui" for="rbui-ignore"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Effacer le dernier cache</span><span class="rb-ui-value">Cliquer pour exécuter</span></div>
<div class="rb-ui-row"><span>Pieds → Épaules</span><span class="rb-ui-switch"><input id="rbui-shoulder" type="checkbox" disabled aria-label="Remplacer les pieds par les épaules"><label class="rb-ui-switch-ui" for="rbui-shoulder"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Configurer les nœuds six axes</span><span class="rb-ui-value">Cliquer pour développer</span></div>
</div>
</div>
</div>
<div class="rb-ui-help">Documentation d'aide</div>
</div>
<p class="rb-ui-hint">Schéma : les interrupteurs sont dans leur état par défaut, les zones repliables peuvent être ouvertes ; référez-vous au logiciel.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#cal_btn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Calibrage (Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>À faire à chaque mise en place</span>
  </span>
</a>
<a class="rb-feature" href="#cal_adv">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><path d="M12 8v8M8 12h8"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Calibrage avancé (Advanced Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>À utiliser au besoin</span>
  </span>
</a>
<a class="rb-feature" href="#cal_speed">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"></path><circle cx="9" cy="8" r="2.2"></circle><circle cx="15" cy="16" r="2.2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Configuration de la vitesse de calibrage (Calibration Speed Config)<span class="rb-tag is-new">Nouveau</span></span>
    <span class="rb-feature-state">Replié par défaut · dépliable</span>
  </span>
</a>
<a class="rb-feature" href="#cal_geo">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18"></path><path d="M5 7l7-4 7 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Assistance magnétique (Mag Assist)<span class="rb-tag is-old">V01 : six axes</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Activé par défaut</span>
  </span>
</a>
<a class="rb-feature" href="#cal_antimag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Mode anti-magnétique (Anti-magnetic Mode)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Désactivé par défaut</span>
  </span>
</a>
<a class="rb-feature" href="#cal_smooth">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M2 12c3-5 6 5 9 0s6 5 9 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Lissage des mouvements (Motion Smoothing)<span class="rb-tag is-old">Ancien : filtrage</span></span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Activé par défaut</span>
  </span>
</a>
<a class="rb-feature" href="#cal_sym">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Calibrage symétrique (Symmetric Calibration)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Activé par défaut</span>
  </span>
</a>
<a class="rb-feature" href="#cal_more">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Zone repliable Paramètres avancés (Advanced Settings)<span class="rb-tag is-new">4 nouveaux</span></span>
    <span class="rb-feature-state">Replié par défaut</span>
  </span>
</a>
<a class="rb-feature" href="#cal_reset">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.6"></path><path d="M20 4v5h-5"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Réinitialisation et aide (Reset & Help)</span>
    <span class="rb-feature-state">Commun au panneau</span>
  </span>
</a>
</div>
</div>

### 1. Calibrage (Calibration) {#cal_btn}

Le calibrage général demande d'enchaîner trois poses : A-Pose, S-Pose et T-Pose, afin d'établir la référence d'orientation du corps entier. Il faut recalibrer après chaque mise en place et après un changement de lieu ; pour les points clés des mouvements et les détails du calibrage, [voir ici](../../tutorial/connect_and_use#pose_calibration).

Pendant le calibrage, le logiciel guide le changement de pose par la voix et des indications de progression. Après l'annonce, maintenez la pose suivante stable, puis respirez naturellement dès que la capture commence, sans haleter ni ajuster sans cesse.

En cas d'échec du calibrage, les causes possibles sont :

* Port non conforme au mode de port, [voir ici](../../tutorial/instroction_for_straps#follow_mode)
* Remplacement accidentel de points, [voir ici](../remap#tracker_replace)
* Problème de pilote USB, [voir ici](../../tutorial/connect_and_use#how_to_solve_cannot_connect)

### 2. Calibrage avancé (Advanced Calibration) {#cal_adv}

Par rapport au bouton Calibrage, cette page ajoute la B-Pose, principalement pour le calibrage du lacet des nœuds Tête, Poitrine et Taille. Le reste est identique à la fonction `Calibrage`.

### 3. Configuration de la vitesse de calibrage (Calibration Speed Config) {#cal_speed}

Dans le schéma ci-dessus, développez « Configuration de la vitesse de calibrage » pour voir ces cinq éléments.

Cliquer sur « Configuration de la vitesse de calibrage » déploie ce groupe de paramètres, qui règle le rythme du calibrage : combien de temps attendre pour chaque pose, et dans quel état on est considéré comme « stabilisé ».

**Calibrage adaptatif (Adaptive Calibration)**, activé par défaut, détermine le moment de la capture. Une fois activé, le calibrage n'avance plus mécaniquement selon un compte à rebours fixe : le logiciel évalue votre état en temps réel. Dès que la pose est prise et que le corps est globalement stable, il commence à capturer les données de cette pose ; si vous ajustez encore votre position et que le corps continue de bouger, l'interface reste en attente et émet un bip jusqu'à ce que vous soyez stabilisé. Ainsi, il ne démarre pas avant que vous soyez prêt, et ne vous fait pas attendre inutilement une fois la pose tenue.

En plus du calibrage adaptatif, il est possible de régler manuellement le rythme du calibrage :

| Paramètre | Valeur par défaut | Rôle | Quand l'ajuster |
| :--- | :--- | :--- | :--- |
| Calibrage adaptatif (Adaptive Calibration) | Activé | Le logiciel détermine si vous êtes stable : stable = capture, sinon attente | Généralement laisser activé |
| Attente avant la première action (First Action Wait) | 2.0 s | Temps de préparation avant le début de la première pose | Augmenter si vous vous équipez lentement ou cherchez votre place |
| Attente avant les actions suivantes (Subsequent Action Wait) | 1.0 s | Temps de préparation avant le passage aux deuxième et troisième poses | Diminuer si vous maîtrisez les mouvements |
| Durée de détection de l'immobilité (Stillness Detection Duration) | 0.50 s | Durée d'immobilité continue requise pour être considéré comme « stabilisé » | Diminuer si le logiciel juge souvent que vous « bougez encore » |
| Seuil d'angle d'immobilité (Stillness Angle Threshold) | 8° | Amplitude de balancement tolérée ; au-delà, vous êtes considéré en mouvement | Augmenter si un léger balancement provoque un échec |

Si le calibrage reste bloqué sur « En attente de stabilisation », augmentez d'abord le seuil d'angle d'immobilité, puis envisagez de raccourcir la durée de détection de l'immobilité ; ces deux réglages sont bien plus simples qu'une nouvelle mise en place des sangles.

### 4. Assistance magnétique (Mag Assist) — « Mode six axes » en V01 et versions antérieures {#cal_geo}

**L'assistance magnétique (Mag Assist)** détermine si l'angle de lacet est corrigé par le magnétomètre :

* **Activé** (par défaut) : utilise le magnétomètre pour corriger le lacet ; même après une utilisation prolongée, il ne dérive pas, mais le résultat dépend du champ magnétique ambiant.
* **Désactivé** : c'est le **mode six axes (6-Axis Mode)** de l'ancienne version ; le magnétomètre n'est pas utilisé, il n'est donc pas du tout sensible aux perturbations magnétiques ; en contrepartie, le gyroscope dérive lentement, ce qui se manifeste par un décalage de l'angle de lacet après une longue utilisation.

:::note Utilisateurs venant d'une ancienne version
Dans V01 et les versions antérieures du logiciel, cet interrupteur s'appelait « Mode six axes » et sa logique était inversée : à l'époque, « activer le mode six axes » signifiait **ne pas utiliser** le magnétomètre. En V02, il est renommé « Assistance magnétique » et activé par défaut : pour revenir à l'ancien mode six axes, **désactivez** l'« Assistance magnétique ».
:::

#### Manifestations concrètes d'un décalage de lacet (lacet de travers) {#head_angle_slant_behavior}

* Debout, le lacet est décalé, par exemple au niveau de la poitrine, ce qui produit une rotation sur soi-même.
* En se penchant vers l'avant, un lacet décalé se manifeste ainsi : vous vous penchez vers l'avant droit, mais le résultat est une flexion vers l'avant latérale.
* Allongé, par exemple avec les jambes alignées avec le corps, un lacet décalé fait que les jambes forment un angle horizontal avec le corps, par exemple les deux jambes inclinées vers la droite.

Pour l'évaluation de l'environnement magnétique, [voir ici](../../QA/magnet).

### 5. Mode anti-magnétique (Anti-magnetic Mode) {#cal_antimag}

- Dans les environnements magnétiques où certains points sont médiocres, il est possible d'activer le mode anti-magnétique.
- Si vous souhaitez que le capteur suive plus rapidement lors de légers balancements du corps, vous pouvez activer le mode anti-magnétique.
  > Par exemple, en cas de balancement gauche-droite, le mode anti-magnétique suit plus vite que le mode non anti-magnétique ; ce dernier suit plus lentement sur de petits balancements, mais l'écart reste faible sur les grands mouvements.

:::info Quand désactiver le mode anti-magnétique

* Pour les utilisateurs qui dansent de façon ample, il est conseillé de désactiver le mode anti-magnétique et de ne pas utiliser le mode six axes ; les danseurs sont invités à pratiquer dans un environnement magnétique de bonne qualité.

&emsp;&emsp;&emsp;&emsp;Bien sûr, à l'avenir, nous pourrions également proposer une version professionnelle du capteur, aux performances gyroscopiques supérieures, avec peut-être un mode de danse ample sans magnétomètre. Restez à l'écoute.
* Si le champ magnétique global est très perturbé, par exemple à proximité d'un transformateur, ou si la pièce contient de grandes enceintes avec un large rayonnement magnétique, ou en cas d'utilisation sur un lit à ressorts en fer, il est conseillé d'activer le mode six axes (c'est-à-dire de désactiver l'assistance magnétique).

:::

L'état de l'interrupteur anti-magnétique est mémorisé par le tracker : chaque activation ou désactivation stocke le résultat dans le tracker, et non dans la configuration du logiciel.

### 6. Lissage des mouvements (Motion Smoothing) — « Filtrage » dans l'ancienne version {#cal_smooth}

Sert à lisser les tremblements des mouvements ; en général, il est conseillé de l'activer. Si une zone tremble encore fortement, vérifiez ce qui suit :

* Vérifiez d'abord si le port de l'équipement provoque le tremblement, par exemple un tracker qui pend dans le vide.
* Vérifiez le niveau anti-magnétique, généralement recommandé à 12 ; en cas de tremblement, réglez-le sur 12 puis testez à nouveau. Pour le réglage, [voir ici](config#update_reject_mag_and_strenth)

### 7. Calibrage symétrique (Symmetric Calibration) {#cal_sym}

Cet interrupteur ne s'applique qu'au moment du calibrage ; il sert principalement à éliminer l'erreur de mesure de l'angle de lacet magnétique (la mesure du lacet magnétique se fait à partir des mouvements de calibrage, qui comportent des erreurs, et le champ magnétique lui-même fluctue, d'où des erreurs de mesure). Il est généralement conseillé de l'activer (le mode six axes le désactive automatiquement). Concrètement, lors du calibrage, à une même position horizontale, le logiciel fait la moyenne des angles de lacet des deux trackers gauche et droit : par exemple, si la cuisse gauche mesure un lacet de 10 degrés et la cuisse droite de 20 degrés, la moyenne retenue sera de 15 degrés.

Il ne faut le désactiver que lorsque les deux jambes sont à la même hauteur horizontale et que la différence de direction du lacet magnétique est importante ; en général, une forte différence de champ magnétique à la même hauteur indique un environnement magnétique médiocre, et le mode six axes est conseillé.

Pour l'évaluation de l'environnement magnétique, [voir ici](../../QA/magnet).

### 8. Zone repliable Paramètres avancés (Advanced Settings) {#cal_more}

Dans le schéma ci-dessus, développez « Paramètres avancés » pour voir ce groupe (replié par défaut).

Cliquez sur le `⌄` au centre en bas du panneau pour le développer. Ce groupe rassemble les éléments avancés ajoutés ou intégrés en V02 ; il est replié par défaut et l'utilisateur ordinaire n'a pas besoin de le modifier.

* **IK au sol (Ground IK)** : sert à régler le déséquilibre entre les deux pieds, par exemple en position assise lorsqu'un pied est au sol et que l'autre est à 2 cm au-dessus, et atténue aussi l'oscillation verticale lors du passage d'un pied à l'autre.
* **Voix et temps de préparation en parallèle (Voice and Prep Time in Parallel)** : permet aux annonces vocales et au temps de préparation de se dérouler en même temps ; désactivé par défaut.
* **Temps de préparation (Prep Time)** : durée de préparation avant le début du calibrage, 4 s par défaut.
* **Ignorer l'expiration du cache de calibrage (Ignore Calibration Cache Expiry)** : ne vérifie plus si le cache du dernier calibrage a expiré.
* **Effacer le cache du dernier calibrage (Clear Last Calibration Cache)** : supprime les données en cache laissées par le dernier calibrage. Si le calibrage est anormal à répétition alors que le port de l'équipement et le champ magnétique sont corrects, effacez d'abord le cache puis recalibrez.
* **Pieds --> Épaules (Feet --> Shoulders)** : fonction avancée ; une fois activée, les pieds sont automatiquement remplacés par les épaules, le pied gauche correspondant à l'épaule gauche et le pied droit à l'épaule droite. Une fois activée, il faut activer `AI Engine`.
* **Configurer les nœuds six axes (Configure 6-Axis Nodes)** : une fois développé, permet d'indiquer quels points activent la fonction six axes. Par défaut, tous sont activés ; les points décochés utilisent le mode non six axes.

### 9. Réinitialisation et aide (Reset & Help) {#cal_reset}

Les deux icônes en haut à droite du panneau : `↻` réinitialise les paramètres de ce panneau aux valeurs par défaut, `?` ouvre la documentation d'aide du panneau en cours. Sur les panneaux suivants, ces deux icônes ont la même fonction et ne sont pas expliquées à nouveau.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Tout développer" data-collapse-label="Réduire, voir par élément" aria-expanded="false">Tout développer</button></div>

<div class="rb-clear"></div>

<a id="cal_pc_panel"></a>

## Panneau PC

<p class="rb-grid-lead">8 contrôles · cliquez sur la liste des fonctions pour voir l'explication</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Schéma du panneau PC">
<div class="rb-ui-head">
<span class="rb-ui-title">PC</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Restaurer les valeurs par défaut de ce panneau">↻</span><span class="rb-ui-act" title="Ouvrir la documentation d'aide">?</span></span>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Tampon d'images</span><span class="rb-ui-switch"><input id="rbui-pc-buf" type="checkbox" checked disabled aria-label="Mise en tampon d'images"><label class="rb-ui-switch-ui" for="rbui-pc-buf"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Miroir gauche-droite</span><span class="rb-ui-switch"><input id="rbui-pc-mir" type="checkbox" checked disabled aria-label="Miroir gauche-droite"><label class="rb-ui-switch-ui" for="rbui-pc-mir"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Moteur IA</span><span class="rb-ui-row-end"><span class="rb-ui-select">with_foot</span><span class="rb-ui-switch"><input id="rbui-pc-ai" type="checkbox" checked disabled aria-label="Moteur IA"><label class="rb-ui-switch-ui" for="rbui-pc-ai"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>Réinitialiser l'origine</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Intervalle auto</span><span class="rb-ui-value">0</span><span class="rb-ui-muted">min</span></span></div>
<div class="rb-ui-row"><span>Réinitialiser le lacet</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Ignorer l'attente</span><span class="rb-ui-switch"><input id="rbui-pc-skip" type="checkbox" disabled aria-label="Ignorer l'attente"><label class="rb-ui-switch-ui" for="rbui-pc-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Verrouiller le déplacement</span><span class="rb-ui-switch"><input id="rbui-pc-lockx" type="checkbox" disabled aria-label="Verrouiller le déplacement"><label class="rb-ui-switch-ui" for="rbui-pc-lockx"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Verrouiller la hauteur</span><span class="rb-ui-switch"><input id="rbui-pc-locky" type="checkbox" disabled aria-label="Verrouiller la hauteur"><label class="rb-ui-switch-ui" for="rbui-pc-locky"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Décalage position (m)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span><span class="rb-ui-value">0.00</span></span></div>
<div class="rb-ui-row"><span>Angle de lacet (°)</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">Gel de la pose</span><span class="rb-ui-switch"><input id="rbui-pc-freeze" type="checkbox" disabled aria-label="Gel de la pose"><label class="rb-ui-switch-ui" for="rbui-pc-freeze"><span class="rb-ui-knob"></span></label></span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>Sortie VMC</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Port VMC</span><span class="rb-ui-value">39539</span><span class="rb-ui-switch"><input id="rbui-pc-vmc" type="checkbox" checked disabled aria-label="Sortie VMC"><label class="rb-ui-switch-ui" for="rbui-pc-vmc"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>Échelle VMC</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:60%"></span><span class="rb-ui-slider-knob" style="left:60%"></span></span><span class="rb-ui-value">1.000</span></div>
<div class="rb-ui-row"><span>Sortie VR</span><span class="rb-ui-switch"><input id="rbui-pc-vrout" type="checkbox" disabled aria-label="Sortie VR"><label class="rb-ui-switch-ui" for="rbui-pc-vrout"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-cols">
<div class="rb-ui-action">Démarrer l'enregistrement</div>
<div class="rb-ui-action rb-ui-muted">Arrêter l'enregistrement</div>
</div>
<div class="rb-ui-help">Documentation d'aide</div>
</div>
<p class="rb-ui-hint">Schéma : l'état de l'interface dépend du logiciel.</p>
</div>
<div class="rb-feature-grid">
<a class="rb-feature" href="#pc_buffer">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16v12H4z"></path><path d="M4 10h16"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Mise en tampon d'images (Frame Buffering)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Activé par défaut</span>
  </span>
</a>
<a class="rb-feature" href="#pc_mirror">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16"></path><path d="M8 8L4 12l4 4M16 8l4 4-4 4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Mode miroir (Mirror Mode)</span>
    <span class="rb-feature-state">À activer au besoin</span>
  </span>
</a>
<a class="rb-feature" href="#pc_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"></rect><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Moteur IA (AI Engine)</span>
    <span class="rb-feature-state">with foot / no foot</span>
  </span>
</a>
<a class="rb-feature" href="#pc_transform">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3v18M3 12h18"></path><path d="M12 3l-3 3M12 3l3 3M21 12l-3-3M21 12l-3 3"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Position · Orientation · Pose</span>
    <span class="rb-feature-state">Courant en streaming / animation</span>
  </span>
</a>
<a class="rb-feature" href="#pc_output">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 12h12"></path><path d="M12 6l6 6-6 6"></path><path d="M20 5v14"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Sortie de protocoles externes (External Protocol Output)</span>
    <span class="rb-feature-state">Intégration de logiciels tiers</span>
  </span>
</a>
<a class="rb-feature" href="#pc_record">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="3"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Enregistrement et lecture hors ligne (Recording & Offline Playback)</span>
    <span class="rb-feature-state">fbx6 : ancien format</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a4 4 0 0 0-4 4v10a4 4 0 0 0 8 0V7a4 4 0 0 0-4-4z"></path><path d="M9 9h6"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Double-tap de calibrage · Poitrine (Double Tap · Chest)</span>
    <span class="rb-feature-state">Fonction avancée</span>
  </span>
</a>
<a class="rb-feature" href="#pc_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 3h8v6H8z"></path><path d="M6 15a6 6 0 0 0 12 0"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Double-tap de calibrage · Taille (Double Tap · Waist)</span>
    <span class="rb-feature-state">Fonction avancée</span>
  </span>
</a>
</div>
</div>

Les réglages ici n'affectent pas les utilisateurs en mode VR ; les utilisateurs VR peuvent sauter cette section.

### 1. Mise en tampon d'images (Frame Buffering) {#pc_buffer}

Par défaut, le mode PC utilise deux images de tampon, soit environ 34 ms. Le tampon améliore la stabilité, par exemple en réduisant la dérive ; les utilisateurs en demi-corps peuvent le désactiver pour un suivi plus réactif. Le tampon d'images n'est pas activé par défaut lorsque `AI Engine` est activé.

### 2. Mode miroir (Mirror Mode) {#pc_mirror}

Miroir gauche-droite, utile aux streamers : comme devant un miroir, la gauche et la droite sont inversées.

### 3. Moteur IA (AI Engine) {#pc_ai}

> Une fois activé, le déplacement global du personnage et le contact des pieds sont déterminés par un modèle `AI`, plutôt que par des algorithmes et des stratégies traditionnels.

> La version `PC` du moteur IA (AI Engine) prend en charge deux modèles : l'un avec des capteurs portés aux deux pieds (`with foot`), l'autre permettant de ne pas porter de capteurs aux pieds (`no foot`).

> Si les pieds ne portent pas de capteurs mais que le modèle `with foot` est sélectionné, comme ce modèle a besoin des données des capteurs de pieds, le logiciel basculera automatiquement sur `no foot` ; le mode `no foot` accepte aussi des capteurs portés aux pieds.

### 4. Position, orientation et pose {#pc_transform}

- L'origine de la capture inertielle dérive facilement ; vous pouvez la réinitialiser directement (c'est-à-dire la position initiale). Vous pouvez définir vous-même l'intervalle de réinitialisation ; par défaut, 0 minute signifie aucune réinitialisation automatique ; si vous le réglez sur `n` minutes, le déplacement du personnage est réinitialisé toutes les `n` minutes.

- Vous pouvez aussi verrouiller le déplacement du personnage dans le plan horizontal et dans le plan vertical ; ces deux fonctions sont généralement demandées par les utilisateurs de streaming.

- Vous pouvez ajuster manuellement la position de référence et l'orientation du personnage, par défaut à l'origine. Cela peut servir aux utilisateurs d'animation ou de streaming : par exemple, certains streamers ont une pièce trop petite pour se placer face à l'écran en `T-Pose` ; ils peuvent alors modifier l'orientation du personnage après le calibrage des mouvements.

- La position suit l'ordre `x y z`, en repère main droite, et représente le déplacement global. L'axe `x` positif pointe vers la droite de l'écran, l'axe `y` positif vers le haut de l'espace, et l'axe `z` positif de l'intérieur de l'écran vers l'extérieur ; la valeur maximale est de 99,9 mètres ; l'angle représente l'orientation du personnage.

- Le gel de la pose (Pose Freeze) est conçu pour les streamers : il sert à figer la pose et à gérer d'autres tâches gênantes, sans exposer la posture. Lorsque l'interrupteur est activé, la pose se fige à l'instant de l'activation ; une fois désactivé, le système revient à l'état de capture en temps réel.

### 5. Sortie de protocoles externes (External Protocol Output) {#pc_output}

**Sortie VMC (VMC Output)**

Utile pour les utilisateurs du protocole VMC. Si un logiciel tiers se connecte via le protocole VMC, il faut activer la sortie VMC.

- Désactivez la sortie pour régler le numéro de port, puis réactivez-la.
- L'échelle VMC sert principalement à adapter le squelette du personnage. Si le squelette piloté dans rebocap diffère du squelette cible, vous constaterez des glissements de pieds, des pieds flottants ou des pieds sous le sol ; ajustez ce réglage pour atténuer le phénomène. Cependant, si vous utilisez un modèle VRM, il est fortement recommandé de téléverser le modèle VRM et de régler cette valeur sur 1.0 ; si vous utilisez un autre modèle et souhaitez un meilleur rendu, il est également conseillé de téléverser le squelette. Le squelette peut être exporté via le plugin Blender ; pour les détails de l'export, consultez [Utilisation du plugin Blender](../../plugins/blender#skeleton_export).

**Sortie VR (VR Output)**, fonction avancée

> Une fois activée, si SteamVR est connecté, des trackers virtuels sont automatiquement émis vers SteamVR. Si vous devez modifier les nœuds de sortie des trackers, passez temporairement au panneau `VR`, modifiez la configuration de la sortie VR, puis revenez. La sortie ici correspond aux positions des points de suivi du squelette virtuel actuel, sans interférence du casque.

> Voici des instructions communautaires pour utiliser SteamVR sans casque ; l'équipe officielle n'assume aucune responsabilité quant aux conséquences et elles sont fournies à titre indicatif uniquement. Elles ne sont disponibles qu'en chinois ; pour les autres langues, utilisez la fonction de traduction de votre navigateur : https://forum.rebocap.site/t/vmt-rebocap/240

### 6. Enregistrement et chargement hors ligne (Recording & Offline Load) {#pc_record}

**Fonction d'enregistrement (Recording)**

> Les étapes de base sont : démarrer l'enregistrement → arrêter l'enregistrement → exporter le mouvement. Trois types peuvent être exportés ici : les formats fbx, bvh et dae. Le support des animations `MMD` est envisagé pour l'avenir.

> Parmi eux, fbx6 est le format FBX traditionnel ; beaucoup de logiciels récents ne prennent pas en charge le format FBX traditionnel.

> Le squelette FBX exporté est compatible avec `Mixamo` et peut être importé directement dans `Blender` et d'autres logiciels 3D. L'animation racine (root motion) et l'ajout d'une `T-Pose` sont des options : par défaut, la capture de mouvement déplace le nœud de bassin ; avec l'animation racine, c'est le nœud racine qui se déplace. De plus, si vous souhaitez que le début de l'animation soit en `T-Pose` (pose par défaut), activez cette option.

> Si vous devez créer des animations avec FBX, notez qu'il faut utiliser les informations de rotation, et non les directions absolues des os du FBX exporté. Nous inviterons ultérieurement des membres de la communauté à enregistrer des vidéos sur la création d'animations à partir des données de capture de mouvement.

<span id="offline-playback" class="legacy-anchor-alias" aria-hidden="true"></span>

**Chargement hors ligne (Offline Load)**

> Rôle : charger et lire hors ligne les données d'enregistrement brut `.rebo_anim` exportées.

> Utilisation : cliquez sur Chargement hors ligne, sélectionnez le fichier de données d'enregistrement brut, et la lecture de l'animation démarre automatiquement, à l'identique du mode en ligne. Avant le chargement, vous pouvez modifier le squelette utilisateur, choisir d'utiliser l'`IK` ou non, d'utiliser `AI Engine` ou non, etc. ; les modifications des paramètres de capture prennent effet en temps réel.

> La vitesse de lecture est réglable, mais elle modifie la fréquence d'images de sortie du SDK ; il n'existe actuellement pas de stratégie d'échantillonnage ni d'interpolation. Vous pouvez mettre en pause, démarrer la lecture, activer la lecture en boucle, etc. Une fois la lecture terminée, le texte du bouton d'état de lecture ne change pas ; pour relancer la lecture, cliquez deux fois sur le bouton de contrôle de lecture.

> L'enregistrement se fait à 60 images/s, on peut donc calculer le numéro d'image cible à partir du temps. Par exemple, pour aller à 10,5 s, allez à l'image 630 ; une fois le numéro d'image modifié, le saut est immédiat.

:::info Utilisation des données officielles par défaut

Si vous souhaitez savoir si votre logiciel est pris en charge, ou simplement connaître le rendu, vous pouvez utiliser les données hors ligne. À ce stade, les données hors ligne sont une vidéo de danse ; il est conseillé de téléverser d'abord le squelette, de passer à `AI Engine`, d'utiliser le mode `with foot` et d'activer `Ground IK`.

Comme le performeur portait le capteur de taille sur l'abdomen et non sur la hanche lors de l'enregistrement, il est conseillé, dans les paramètres de capture de mouvement et sous les paramètres `IK`, de régler la souplesse de la taille sur 1.3, le poids IK sur 1.4 et la flexion des jambes autour de 3.5.

:::

### 7. Double-tap de calibrage — poitrine (Double Tap Calibration — Chest) {#pc_tap_chest}

Une fois activé, un double-tapotement du capteur permet de déclencher la fonction ; le double-tapotement de la poitrine sert à réinitialiser l'origine.

Remarque : le double-tapotement désigne le fait de tapoter le capteur, pas d'appuyer deux fois sur le bouton du capteur ! Ne touchez pas au bouton par erreur ! L'intervalle entre les tapotements est de 0,45 s maximum et de 0,2 s minimum ; il faut tapoter avec une certaine force.

### 8. Double-tap de calibrage — taille (Double Tap Calibration — Waist) {#pc_tap_waist}

Une fois activé, le double-tapotement du capteur permet de déclencher une fonction : le double-tapotement de la poitrine réinitialise l'origine, celui de la taille déclenche la fonction de calibrage des mouvements.

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Tout développer" data-collapse-label="Réduire, voir par élément" aria-expanded="false">Tout développer</button></div>

<div class="rb-clear"></div>

<a id="vr_pannel"></a>

## Panneau VR

<p class="rb-grid-lead">20 contrôles · cliquez sur la liste des fonctions pour voir l'explication</p>

<div class="rb-hero">
<div class="rb-ui">
<div class="rb-ui-panel" role="group" aria-label="Schéma du panneau VR">
<div class="rb-ui-head">
<span class="rb-ui-title">SteamVR</span>
<span class="rb-ui-acts"><span class="rb-ui-act" title="Restaurer les valeurs par défaut de ce panneau">↻</span><span class="rb-ui-act" title="Ouvrir la documentation d'aide">?</span></span>
</div>
<div class="rb-ui-row"><span class="rb-ui-action-grow">Réinitialiser le lacet</span><span class="rb-ui-row-end"><span class="rb-ui-muted">Ignorer l'attente</span><span class="rb-ui-switch"><input id="rbui-vr-skip" type="checkbox" checked disabled aria-label="Ignorer l'attente"><label class="rb-ui-switch-ui" for="rbui-vr-skip"><span class="rb-ui-knob"></span></label></span></span></div>
<div class="rb-ui-row"><span>Mode haute fréquence</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-fps" type="checkbox" checked disabled aria-label="Mode haute fréquence d'images"><label class="rb-ui-switch-ui" for="rbui-vr-fps"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Contrôle du débit</span><span class="rb-ui-select">180 FPS</span></span></div>
<div class="rb-ui-row"><span>Position et angle du casque</span><span class="rb-ui-row-end"><span class="rb-ui-muted">100.0 0.0 0.0 (CM)</span><span class="rb-ui-value">0°</span></span></div>
<div class="rb-ui-box">
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Anti-glissement des pieds</span><span class="rb-ui-switch"><input id="rbui-vr-antislip" type="checkbox" disabled aria-label="Anti-glissement des pieds"><label class="rb-ui-switch-ui" for="rbui-vr-antislip"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>IK de collision au sol</span><span class="rb-ui-switch"><input id="rbui-vr-ground" type="checkbox" checked disabled aria-label="IK de collision au sol"><label class="rb-ui-switch-ui" for="rbui-vr-ground"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Recentrage automatique</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-recenter" type="checkbox" disabled aria-label="Recentrage automatique"><label class="rb-ui-switch-ui" for="rbui-vr-recenter"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Seuil de recentrage</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:55%"></span><span class="rb-ui-slider-knob" style="left:55%"></span></span><span class="rb-ui-value">40</span></span></div>
</div>
<div class="rb-ui-box">
<div class="rb-ui-row"><span>Configurer les nœuds de sortie SteamVR</span><span class="rb-ui-row-end"><span class="rb-ui-select">Cliquer pour développer</span></span></div>
<div class="rb-ui-cols">
<div class="rb-ui-row"><span>Masquer à l'arrêt</span><span class="rb-ui-switch"><input id="rbui-vr-autohide" type="checkbox" disabled aria-label="Masquer automatiquement à l'arrêt"><label class="rb-ui-switch-ui" for="rbui-vr-autohide"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-row"><span>Fusionner les nœuds des jambes</span><span class="rb-ui-switch"><input id="rbui-vr-legmerge" type="checkbox" disabled aria-label="Fusionner les nœuds des jambes"><label class="rb-ui-switch-ui" for="rbui-vr-legmerge"><span class="rb-ui-knob"></span></label></span></div>
</div>
<div class="rb-ui-row"><span>Diagnostics de positionnement</span><span class="rb-ui-row-end"><span class="rb-ui-switch"><input id="rbui-vr-diag" type="checkbox" disabled aria-label="Diagnostics de positionnement"><label class="rb-ui-switch-ui" for="rbui-vr-diag"><span class="rb-ui-knob"></span></label></span><span class="rb-ui-muted">Distance</span><span class="rb-ui-slider" aria-hidden="true"><span class="rb-ui-slider-fill" style="width:40%"></span><span class="rb-ui-slider-knob" style="left:40%"></span></span><span class="rb-ui-value">100</span></span></div>
</div>
<div class="rb-ui-row"><span>Hauteur du sol virtuel</span><span class="rb-ui-row-end"><span class="rb-ui-value">0</span><span class="rb-ui-muted">cm</span></span></div>
<div class="rb-ui-row"><span>Moteur IA</span><span class="rb-ui-switch"><input id="rbui-vr-ai" type="checkbox" checked disabled aria-label="Moteur IA"><label class="rb-ui-switch-ui" for="rbui-vr-ai"><span class="rb-ui-knob"></span></label></span></div>
<div class="rb-ui-sub rb-ui-sub-left">Attribution des tapotements</div>
<div class="rb-ui-tap">
<span class="rb-ui-tap-item"><b>7 Poitrine</b><em>VR · Réinitialiser le lacet</em></span>
<span class="rb-ui-tap-item"><b>0 Taille</b><em>VR · Calibrage des mouvements</em></span>
</div>
<div class="rb-ui-action">Gérer les règles de tapotement</div>
<div class="rb-ui-help">Documentation d'aide</div>
</div>
<p class="rb-ui-hint">Schéma : l'état de l'interface dépend du logiciel.</p>
</div>
<div class="rb-feature-grid cols-2">
<a class="rb-feature" href="#vr_conn">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">État de connexion SteamVR (SteamVR Connection Status)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Connexion réussie = vert</span>
  </span>
</a>
<a class="rb-feature" href="#vr_yaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Réinitialiser le lacet (Reset Yaw)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>À recentrer en cas de dérive</span>
  </span>
</a>
<a class="rb-feature" href="#vr_hmd">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Informations de position du casque (Headset Position)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Unité : cm</span>
  </span>
</a>
<a class="rb-feature" href="#vr_antislip">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Anti-glissement des pieds (Anti-Slip)</span>
    <span class="rb-feature-state">Recommandé hors danse intense</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ground">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">IK de collision au sol (Ground Collision IK)</span>
    <span class="rb-feature-state">Corrige le déséquilibre des pieds</span>
  </span>
</a>
<a class="rb-feature" href="#vr_recenter">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Recentrage automatique (Auto Recenter)</span>
    <span class="rb-feature-state">Déclenché après ~1 s d'immobilité</span>
  </span>
</a>
<a class="rb-feature" href="#vr_follow">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Poitrine / Taille suivent le casque (Chest / Waist Follow Headset)</span>
    <span class="rb-feature-state">À activer au besoin</span>
  </span>
</a>
<a class="rb-feature" href="#vr_vtracker">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Trackers virtuels (Virtual Trackers)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>À configurer au besoin</span>
  </span>
</a>
<a class="rb-feature" href="#vr_autohide">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Masquer automatiquement à l'arrêt (Auto Hide on Power Off)</span>
    <span class="rb-feature-state">À activer au besoin</span>
  </span>
</a>
<a class="rb-feature" href="#vr_legmerge">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Fusionner les nœuds des jambes (Leg Merge)</span>
    <span class="rb-feature-state">Emplacement VRC recommandé</span>
  </span>
</a>
<a class="rb-feature" href="#vr_diag">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Diagnostics de positionnement (Positioning Diagnostics)</span>
    <span class="rb-feature-state">Aide au diagnostic</span>
  </span>
</a>
<a class="rb-feature" href="#vr_floor">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Hauteur du sol virtuel (Virtual Floor Height)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>0 cm par défaut</span>
  </span>
</a>
<a class="rb-feature" href="#vr_ai">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Moteur IA (AI Engine)</span>
    <span class="rb-feature-state">Capture 5 points</span>
  </span>
</a>
<a class="rb-feature" href="#vr_loco">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Marche sur place & remplacement de position (Locomotion in Place & Replace Position)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Interrupteur principal</span>
  </span>
</a>
<a class="rb-feature" href="#vr_walk">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Configuration de la marche sur place (Locomotion in Place Config)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Interrupteur principal requis</span>
  </span>
</a>
<a class="rb-feature" href="#vr_armyaw">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Calibrer le lacet des bras (Calibrate Arm Yaw)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>À activer au besoin</span>
  </span>
</a>
<a class="rb-feature" href="#vr_replace">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Remplacer la position du contrôleur (Replace Controller Position)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Interrupteur principal requis</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_chest">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Double-tap poitrine (Chest Double Tap)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Fonction avancée</span>
  </span>
</a>
<a class="rb-feature" href="#vr_tap_waist">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"></path></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Double-tap taille (Waist Double Tap)</span>
    <span class="rb-feature-state"><i class="rb-dot"></i>Fonction avancée</span>
  </span>
</a>
<a class="rb-feature" href="#vr_auto_height">
  <span class="rb-feature-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
  <span class="rb-feature-main">
    <span class="rb-feature-title">Taille automatique VR (VR Auto Height)</span>
    <span class="rb-feature-state"><i class="rb-dot is-on"></i>Activé par défaut</span>
  </span>
</a>
</div>
</div>

### 1. Indicateur d'état de connexion SteamVR (SteamVR Connection Status) {#vr_conn}
Si la connexion réussit, l'indicateur est vert ; sinon il n'y a pas de connexion. En cas d'impossibilité de connexion, [voir ici](../../third_party_software_access/steamvr/README.md#vr_cannot_connect)

### 2. Réinitialiser le lacet (Reset Yaw) {#vr_yaw}
Lors de la réinitialisation du lacet, le corps entier doit rester sans angle latéral, avec uniquement une rotation autour de l'axe latéral du corps. Par exemple, debout, gardez la pose A ; assis, les genoux pointent droit devant ; allongé, le corps est en ligne droite. **Le calibrage du lacet des bras est contrôlé par l'interrupteur séparé « Calibrer le lacet des bras »** ; lorsque cet interrupteur est activé et que les nœuds de sortie des bras sont ouverts, la réinitialisation du lacet corrige aussi l'angle de lacet des bras.

La fonction ici sert principalement à recalibrer un lacet de travers ; pour les manifestations d'un lacet décalé, voir [ici](#head_angle_slant_behavior). Si après le calibrage vous constatez encore un décalage, considérez les trois facteurs suivants :
   * la sangle elle-même est de travers
   * **situé sur la limite de sécurité du casque autonome ou au-delà** : vous pouvez agrandir la limite de sécurité ou la désactiver ; agrandissez-la en priorité.
   * un outil comme vrc toolkit a modifié l'angle de lacet ; il faut le remettre à 0

L'interrupteur de saut rapide ici sert principalement à raccourcir la durée du calibrage du lacet ; lorsqu'il est désactivé, un temps d'attente indicatif est annoncé ; lorsqu'il est activé, aucun temps d'attente n'est réservé.

### 3. Informations de position du casque (Headset Position) {#vr_hmd}
Ici s'affiche la position du casque, en CM ; la deuxième valeur est la hauteur, et la plus à droite est l'angle de tangage du casque lui-même.

### 4. Anti-glissement des pieds (Anti-Slip) {#vr_antislip}
Lorsque l'anti-glissement des pieds est désactivé, la position des points du corps est entièrement pilotée par la position du casque, sans fixation des pieds au sol. En mode par défaut, il y a donc forcément du glissement des pieds ; garder le squelette du corps cohérent avec la réalité peut l'atténuer.

De plus, lorsque la hauteur des pieds du personnage dépasse environ 20 cm, le calcul interne bascule aussi automatiquement en mode par défaut. Une fois l'anti-glissement activé, les pieds sont collés au sol de force ; pour les mouvements non rapides, le rendu est plus naturel, et l'option est généralement recommandée hors danse intense.

### 5. IK de collision au sol (Ground Collision IK) {#vr_ground}
> Sert à régler le déséquilibre entre les deux pieds, par exemple en position assise lorsqu'un pied est au sol et que l'autre est à 2 cm au-dessus ; atténue aussi l'oscillation verticale lors du passage d'un pied à l'autre.

### 6. Fonction de recentrage automatique (Auto Recenter) {#vr_recenter}
Le recentrage automatique ici se déclenche lorsque l'utilisateur reste immobile environ 1 seconde. Le seuil de recentrage correspond à la distance entre la pose actuelle et la pose en mode suivi (c'est-à-dire entièrement pilotée par le casque) pour les trackers virtuels ; dès qu'un tracker dépasse ce seuil, le recentrage se déclenche. Si le seuil est très bas, le recentrage se produira fréquemment, et vous verrez les trackers faire de petites téléportations instantanées.

Après le recentrage, les trackers reviennent immédiatement à leur position en mode suivi. Si le résultat du recentrage semble incorrect, passez en mode suivi pour vérifier : il est possible que le lacet lui-même soit de travers ou que la sangle soit de travers.

### 7. Poitrine | Taille suivent le casque (Chest | Waist Follow Headset) {#vr_follow}
 Par défaut, si l'anti-glissement des pieds est activé, la position de tous les nœuds est déterminée conjointement par le casque et la position des pieds ; une fois l'interrupteur activé ici, la position des nœuds de la poitrine et de la taille est déterminée uniquement par la position du casque.

### 8. Trackers virtuels (Virtual Trackers) {#vr_vtracker}
 Ici vous contrôlez quels trackers virtuels sont affichés ; vous pouvez les configurer vous-même. Par exemple, les bras sont activés par défaut ; vous pouvez cliquer ici pour désactiver les points des bras. Si le mode VRC est activé, les capteurs des cuisses et des jambes inférieures sont fusionnés et placés au niveau des genoux ; le joueur peut choisir selon sa situation. Activer le mode VRC ne garantit pas un meilleur rendu dans VRC : ces options placent surtout les trackers virtuels sur des points plus adaptés au calcul IK de VRC, mais cela ne signifie pas que le résultat sera meilleur ; l'IK de VRC dépend de nombreux facteurs, notamment la cohérence entre le squelette virtuel et la personne réelle.

### 9. Masquer automatiquement à l'arrêt (Auto Hide on Power Off) {#vr_autohide}
 Masque automatiquement les capteurs non utilisés, mais il y a un cas particulier : si la fonction de fusion des nœuds des jambes est utilisée, les capteurs des pieds échappent à la dissimulation.

### 10. Fusionner les nœuds des jambes (Leg Merge) {#vr_legmerge}
 Fusionne les capteurs virtuels des cuisses et des jambes inférieures au niveau de l'articulation du genou ; c'est aussi l'emplacement de capteurs recommandé par défaut dans VRC, mais cela ne signifie pas que le rendu à l'intérieur de VRC sera meilleur !

### 11. Diagnostics de positionnement (Positioning Diagnostics) {#vr_diag}
 Cette fonction aide à évaluer la qualité de positionnement des trackers. Une fois activée, elle duplique un nouvel ensemble de trackers virtuels directement devant vous ; l'unité de distance est le cm et la distance se règle avec un curseur. Pour voir les trackers virtuels, il est conseillé de passer dans la scène SteamVR par défaut ! Dans les logiciels tiers comme reborn ou VRC, les trackers virtuels sont généralement invisibles sauf en mode spécial.

### 12. Hauteur du sol virtuel (Virtual Floor Height) {#vr_floor}
 Sert à ajuster la hauteur du sol virtuel lorsqu'on utilise l'appareil sur un lit ou une zone plus haute que le sol, ou une zone plus basse que le sol d'origine. Dans d'autres cas, vous pouvez aussi l'ajuster selon la situation : par exemple, certains joueurs règlent la hauteur du sol virtuel un peu au-dessus du sol réel (env. 3 à 5 cm), ce qui donne plus d'espace au solveur IK et un rendu global un peu meilleur.

### 13. Moteur IA (AI Engine) {#vr_ai}
 L'activation du moteur IA (AI Engine) prend en charge la capture de mouvement à 5 points : deux points sur les chevilles (recommandé à environ 5 cm au-dessus de la cheville), deux points sur les cuisses et un point sur la taille ; c'est le minimum de points requis. Les autres points peuvent être portés selon la situation ; s'ils ne le sont pas, le modèle IA prédira l'orientation des nœuds des pieds et de la poitrine.

### 14. Interrupteur « Marche sur place & remplacement de position » (Locomotion in Place & Replace Position) {#vr_loco}
 Ces deux fonctions sont implémentées dans le plugin rebocap en interceptant les contrôleurs internes de SteamVR ; elles n'ont aucun effet sur les outils de streaming officiels comme `steam link` ou `pico connect`, mais pour le streaming VD (VirtualDesktop), elles empêchent VD de passer de l'état manette à l'état suivi des doigts. Chaque activation ou désactivation de cette fonction nécessite un redémarrage de SteamVR pour prendre effet.
 > Si cette fonction est désactivée, il est impossible d'utiliser la marche sur place ni le remplacement de position du contrôleur.

### 15. Zone de configuration de la marche sur place (Locomotion in Place) {#vr_walk}
 Cette fonction exige l'activation de l'interrupteur principal, c'est-à-dire l'interrupteur « Marche sur place & remplacement de position » ci-dessus. Elle détourne les données du joystick du contrôleur (vous pouvez choisir le joystick gauche ou droit) et simule des données de joystick par des pas sur place, afin de faire marcher le personnage du jeu en marchant sur place ; cela réduit assez bien le mal des transports lié au déplacement au joystick (avec un certain effet de tromperie corticale). Pendant la marche sur place, la direction par défaut est droit devant ; le joystick correspondant contrôle la direction de marche, par exemple pour reculer ; la vitesse des pas sur place se règle via le multiplicateur de marche, et la vitesse angulaire de vos propres pas influence directement la vitesse d'avance.
 > Par défaut, une fois la marche sur place activée, le joystick du contrôleur correspondant devient inactif ; nous avons toutefois ajouté un interrupteur qui rétablit la fonction du joystick lorsqu'aucun pas sur place n'est détecté, mais cela peut facilement provoquer le mal des transports.

### 16. Calibrer le lacet des bras (Calibrate Arm Yaw) {#vr_armyaw}
 Une fois activé, si les nœuds des bras sont ouverts, le calibrage du lacet corrige aussi l'angle de lacet des bras ; pendant le calibrage du lacet, il est conseillé de placer les bras symétriquement, naturellement le long du corps (avec un angle d'environ 10 à 25 degrés par rapport à la poitrine) ; vous pouvez ajuster la position des bras selon le rendu du calibrage.

### 17. Remplacer la position du contrôleur (Replace Controller Position) {#vr_replace}
 Cette fonction exige l'activation de l'interrupteur principal, c'est-à-dire l'interrupteur « Marche sur place & remplacement de position » ci-dessus. Une fois activée, si les nœuds de sortie des deux mains sont aussi ouverts, les points des trackers rebocap recouvrent les points de sortie des manettes ; les manettes doivent rester connectées pendant l'opération. Son rôle principal est de résoudre la perte de positionnement des manettes dans les angles morts visuels du casque.
 > Remarque : pour certains contrôleurs, l'angle du rayon n'est pas aligné avec la direction de la manette ; il faut alors modifier le fichier `data/replace_controller_angle.txt` pour régler l'angle de compensation du contrôleur. Par exemple, pour la manette `pico`, réglez la valeur sur 25 (ce qui correspond à une rotation de 25 degrés vers l'avant) ; adaptez-la selon l'orientation de la manette en Tpose ; après chaque modification, activez puis désactivez cette fonction pour qu'elle prenne effet.

### 18. Double-tap poitrine (Chest Double Tap, fonction avancée) {#vr_tap_chest}
 Une fois activé, un double-tapotement du capteur de poitrine sert à déclencher la réinitialisation du lacet.

 Remarque : le double-tapotement désigne le fait de tapoter le capteur, pas d'appuyer deux fois sur le bouton du capteur ! Ne touchez pas au bouton par erreur ! L'intervalle entre les tapotements est de 0,45 s maximum et de 0,2 s minimum, avec une certaine force. De plus, pendant le sommeil, un déclenchement accidentel est possible ; il est conseillé de le désactiver.

### 19. Double-tap taille (Waist Double Tap, fonction avancée) {#vr_tap_waist}
 Utilisation identique au double-tap poitrine ; après le double-tapotement, la fonction de calibrage des mouvements est déclenchée.

### Taille automatique VR (VR Auto Height) {#vr_auto_height}
Cette option a été déplacée dans la section Squelette ; elle est activée par défaut. La taille automatique ici déduit la taille de l'utilisateur à partir de la hauteur du casque. Cependant, la mesure de hauteur du casque est facilement influencée par l'environnement personnel et dépend aussi de la précision de mesure du casque. Actuellement, la formule de calcul de la taille est : `height = headset * 1.05`.

Autrement dit, baisser ou lever la tête pendant le calibrage influence la mesure de la taille. En général, essayez de maintenir l'erreur de mesure dans ±3 cm ; si l'erreur est importante, envisagez de calibrer la distance entre le casque et le sol.

:::danger Explication de l'erreur de mesure

Une erreur importante de mesure de la hauteur n'a rien à voir avec l'appareil rebocap ni avec le logiciel rebocap lui-même : rebocap lit simplement la hauteur du casque, puis la multiplie par 1,05 pour estimer la taille. Si l'erreur est importante, elle est généralement causée par l'erreur de mesure de hauteur du casque autonome !!!

L'erreur de mesure du casque autonome se corrige généralement en calibrant la hauteur du sol ; si l'erreur reste très importante, envisagez l'influence de l'environnement (la mesure du casque autonome se fait principalement à partir de l'environnement vu par les caméras) ; trouver un endroit relativement dégagé dans la pièce peut atténuer le problème.

:::

<div class="rb-all-wrap"><button type="button" class="rb-all-toggle" data-all-label="Tout développer" data-collapse-label="Réduire, voir par élément" aria-expanded="false">Tout développer</button></div>

<div class="rb-clear"></div>

:::info Différences connues de cette version (V02 Beta03.4.1)
Les contrôles suivants sont déjà présents dans cette version du logiciel, mais ne sont pas encore détaillés un par un sur cette page ; ils seront complétés ultérieurement :

* En haut du panneau VR, ajout du « Mode haute fréquence d'images » et du « Contrôle de la fréquence d'images » (option 180 FPS).
* En bas du panneau VR, « Attribution des tapotements » et « Gérer les règles de tapotement » correspondent aux fonctions de double-tap des points 18 et 19 de cet article ; vous pouvez y consulter et ajuster les actions de tapotement attribuées.
:::

<br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/><br/>