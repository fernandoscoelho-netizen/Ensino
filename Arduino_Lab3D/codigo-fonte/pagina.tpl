<!DOCTYPE html>
<html lang="pt-PT" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Laboratório Arduino 3D · Placas, sensores e programação</title>
<style>/*CSS*/</style>
</head>
<body>
<header class="top">
  <div class="brand">
    <svg viewBox="0 0 40 40"><rect x="3" y="8" width="34" height="24" rx="4" fill="#0e7c86"/><rect x="8" y="5" width="14" height="4" rx="1" fill="#14161a"/><rect x="24" y="5" width="9" height="4" rx="1" fill="#14161a"/><rect x="14" y="31" width="19" height="4" rx="1" fill="#14161a"/><rect x="16" y="16" width="16" height="6" rx="1" fill="#17181c"/><rect x="1" y="13" width="8" height="7" rx="1" fill="#c9ced6"/><circle cx="11" cy="26" r="2" fill="#ffb547"/></svg>
    <div><b>Laboratório Arduino 3D</b><span>Placas, sensores e programação em C/C++</span></div>
  </div>
  <nav id="tabs">
    <button type="button" data-tab="placas">Placas 3D</button>
    <button type="button" data-tab="exp">Sensores</button>
    <button type="button" data-tab="pull">Pull-up / Pull-down</button>
    <button type="button" data-tab="demo">Demonstrações</button>
    <button type="button" data-tab="prog">Programar</button>
    <button type="button" data-tab="comp">Guia técnico</button>
  </nav>
  <div class="tools"><button class="mini" id="b3d" type="button">Vista 2D leve</button><button class="mini" id="bth" type="button" title="Tema claro / escuro">◐ Tema</button></div>
</header>
<main>
  <section id="lab" class="g3">
    <aside class="side" id="left"></aside>
    <div class="stage">
      <div id="view"></div><div id="view2d"></div>
      <div class="vbtns"><button class="mini" id="bcol" type="button" title="Colorir os pinos por tipo">Cores dos pinos</button><button class="mini" data-view="top" type="button">Topo</button><button class="mini" data-view="front" type="button">Frente</button><button class="mini" data-view="reset" type="button">Repor vista</button></div>
      <div id="hint"></div>
      <div id="tour" hidden></div>
    </div>
    <aside class="side r" id="right"></aside>
  </section>
  <section id="pull" class="g3" hidden>
    <aside class="side">
      <div class="ttl">Montagem</div>
      <div id="pumodes"></div>
      <div class="ttl">Experimenta</div>
      <button type="button" class="btn wide hold" id="pupress" style="margin-top:0">Premir o botão <small>(manter premido)</small></button>
      <label class="chk"><input type="checkbox" id="pulock"> Manter o botão premido</label>
      <div class="ctrl" id="purw" style="margin-top:16px"><label><span>Valor da resistência</span><b id="purv">10 kΩ</b></label><input type="range" id="pur" min="1" max="100" step="1" value="10"></div>
      <div class="ttl">Medições</div>
      <div class="meters" id="pum"></div>
    </aside>
    <div class="pu-c">
      <div class="pu-card"><canvas id="pusvg" width="1520" height="892"></canvas></div>
      <div class="pu-card"><div class="ttl">Osciloscópio: tensão no pino (CH1) e leitura do programa (CH2)</div><canvas id="scope" width="1520" height="500"></canvas><p class="fine" style="margin:8px 2px 0">Repara em dois pormenores reais: ao premir ou largar, o traço treme por instantes (é o ressalto dos contactos do botão) e, com uma resistência maior, a tensão demora mais a estabilizar.</p></div>
    </div>
    <aside class="side r" id="putext"></aside>
  </section>
  <section id="demo" class="g2" hidden><aside class="side" id="demonav"></aside><div class="doc" id="demomain"></div></section>
  <section id="prog" class="g2" hidden><aside class="side" id="prognav"></aside><div class="doc" id="progmain"></div></section>
  <section id="comp" hidden><div class="doc" id="compmain" style="height:100%"></div></section>
</main>
<div id="tip" hidden></div>
<script>/*THREE*/</script>
<script>/*APP*/</script>
</body>
</html>
