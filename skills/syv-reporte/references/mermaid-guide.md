# Mermaid — tema Diseño Verde (mobile-safe)

Diagramas temáticos al verde olivo. Todo bloque va envuelto en
`<div class="diagram"><pre class="mermaid">…</pre></div>`. El CSS del template
ya garantiza: **fondo oscuro, alto ≥ ~media pantalla, y scroll horizontal**
(la svg se escala a una altura fija y desborda a lo ancho — nunca se encoge
ilegible en mobile).

## Bloque init (poné esto al inicio de CADA diagrama)
Trae **defaults oscuros** para que **ningún nodo salga blanco** aunque te
olvides de clasificarlo (ese era el bug del fondo claro que choca):
```
%%{init: {'theme':'base','fontFamily':"'Nunito',sans-serif",'themeVariables':{'background':'#141210','mainBkg':'#1A1714','primaryColor':'#1A1714','primaryTextColor':'#F3EEE4','primaryBorderColor':'#3A352F','secondaryColor':'#1A201A','tertiaryColor':'#141210','lineColor':'#CDBFA8','textColor':'#F3EEE4','nodeBorder':'#3A352F','clusterBkg':'#141210','clusterBorder':'#3A352F','edgeLabelBackground':'#141210','titleColor':'#F3EEE4'},'flowchart':{'curve':'basis','htmlLabels':true,'nodeSpacing':45,'rankSpacing':55}}}%%
```

## Kit de clases (pegá al FINAL del cuerpo, luego `class …`)
El estilo de nodo va por `classDef`, **no** por `themeVariables` (renderiza
confiable). Líder = verde; segundas voces = celeste/ámbar/petróleo; rojo = corte.
```
classDef step fill:#1A1714,stroke:#3A352F,stroke-width:1.5px,color:#F3EEE4,rx:10,ry:10;
classDef lead fill:#1A1714,stroke:#7B8A4E,stroke-width:1.75px,color:#97A267,rx:10,ry:10;
classDef ok   fill:#1A1714,stroke:#7B8A4E,stroke-width:1.5px,color:#B4BE8E,rx:10,ry:10;
classDef inst fill:#1A1714,stroke:#8FB8D6,stroke-width:1.5px,color:#8FB8D6,rx:10,ry:10;
classDef tool fill:#1A1714,stroke:#E0A23C,stroke-width:1.5px,color:#EFC074,rx:10,ry:10;
classDef bad  fill:#1A1714,stroke:#D9694E,stroke-width:1.5px,color:#D9694E,rx:10,ry:10;
```
> El neón `#34E867` **no** aparece en diagramas (es solo el glow de fondo).
> El acento de nodos es el verde olivo `#7B8A4E`. Nada de fills claros.

## Ejemplo completo (flowchart)
**Todos** los nodos van clasificados — incluido cada rama:
```mermaid
%%{init: {'theme':'base','fontFamily':"'Nunito',sans-serif",'themeVariables':{'background':'#141210','mainBkg':'#1A1714','primaryColor':'#1A1714','primaryTextColor':'#F3EEE4','primaryBorderColor':'#3A352F','lineColor':'#CDBFA8','textColor':'#F3EEE4','nodeBorder':'#3A352F','edgeLabelBackground':'#141210'},'flowchart':{'curve':'basis','htmlLabels':true,'nodeSpacing':45,'rankSpacing':55}}}%%
flowchart TD
  A([entrada]) --> B{validar}
  B -->|ok| C[procesar]
  B -->|falla| D[rechazar]
  C --> E([listo])
  classDef step fill:#1A1714,stroke:#3A352F,stroke-width:1.5px,color:#F3EEE4,rx:10,ry:10;
  classDef lead fill:#1A1714,stroke:#7B8A4E,stroke-width:1.75px,color:#97A267,rx:10,ry:10;
  classDef ok   fill:#1A1714,stroke:#7B8A4E,stroke-width:1.5px,color:#B4BE8E,rx:10,ry:10;
  classDef bad  fill:#1A1714,stroke:#D9694E,stroke-width:1.5px,color:#D9694E,rx:10,ry:10;
  class A,C step
  class B lead
  class E ok
  class D bad
```

## Reglas duras (no romper el render ni el mobile)
1. **Clasificá TODOS los nodos.** Un nodo sin `class` hereda el default; aunque
   el init lo pone oscuro, igual asignale una clase del kit para color correcto.
   Nunca dejes fills claros: **chocan con el fondo**.
2. **Nunca** `{{ }}` ni `{ }` sueltos dentro del bloque — colisionan con la
   sintaxis de nodos. Escribí etiquetas literales y concretas al generar.
3. **State diagrams**: ids sin `{}` ni espacios; para texto con espacios usá
   `s1 : etiqueta`.
4. Usá el **kit de classDef**, no `themeVariables`, para colorear nodos.
5. **Mobile**: no toques el CSS de `.diagram` — ya fuerza alto ~media pantalla y
   scroll horizontal. No metas `style` de ancho en la svg; dejá que desborde.
   Mantené los flujos **verticales (TD)** cuando puedas: scrollean mejor en
   teléfono. Para flujos anchos (LR), confiá en el scroll del frame.
6. El loader de mermaid ya está al final de `templates/report.html`. Si el
   reporte **no** tiene diagramas, borrá ese `<script>`.
7. cdn `mermaid@11` + fuentes de Google = las **únicas** dependencias externas.
