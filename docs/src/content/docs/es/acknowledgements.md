---
title: "Agradecimientos"
description: "Aether Panel existe gracias a las personas que reportan errores, prueban versiones, traducen la interfaz, escriben documentación y ayudan a los demás en la…"
---

Aether Panel existe gracias a las personas que reportan errores, prueban versiones, traducen la interfaz, escriben documentación y ayudan a los demás en la comunidad. Gracias.

<script type="module" src="https://ascii.rest/ascii.js"></script>

<div class="ascii-art" aria-hidden="true">
  <ascii-art piece="glitch" options='{"text":"GRACIAS"}' label="Aether Panel"></ascii-art>
</div>

## Colaboradores

<div class="credits-grid">
    <article class="credit-card">
        <img src="/credits/placeholder.svg" alt="Retrato de Tu nombre" loading="lazy" />
        <h3>Tu nombre</h3>
        <p>Mantenedor</p>
        <a href="https://github.com/">GitHub</a>
    </article>
    <article class="credit-card">
        <img src="/credits/placeholder.svg" alt="Retrato de Tu nombre" loading="lazy" />
        <h3>Tu nombre</h3>
        <p>Colaborador</p>
        <a href="https://github.com/">GitHub</a>
    </article>
    <article class="credit-card">
        <img src="/credits/placeholder.svg" alt="Retrato de Tu nombre" loading="lazy" />
        <h3>Tu nombre</h3>
        <p>Traductor</p>
        <a href="https://github.com/">GitHub</a>
    </article>
</div>

<style>
.ascii-art {
  display: flex;
  justify-content: center;
  margin: 2rem 0;
  overflow: hidden;
  font-size: clamp(8px, 2vw, 18px); /* los text pieces usan el font-size del elemento */
  line-height: 1.2;
}
.credits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}
.credit-card {
  text-align: center;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider, rgba(255,255,255,.1));
  border-radius: 12px;
}
.credit-card img {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto .75rem;
}
</style>

<!--
Para añadir una persona:
1. Guarda su foto en docs/public/credits/ (por ejemplo docs/public/credits/nombre.jpg).
2. Copia un bloque <article class="credit-card"> y actualiza la imagen, el nombre, el rol y el enlace.
-->
