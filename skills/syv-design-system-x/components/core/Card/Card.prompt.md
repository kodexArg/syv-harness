Surface card — the default content container. Gradient warm-black fill, hairline border, 28px radius, never a drop shadow.

```jsx
<Card>
  <Kicker num="01">expediente</Kicker>
  <h3>cirujanos del alma</h3>
  <p>responden solo ante el papa.</p>
</Card>
<Card variant="emphasis" glow>…</Card>
```

Variants: `default` (warm-black gradient), `alt` (military moss-green surface), `emphasis` (green-deep hairline). Set `glow` to paint the single off-center phosphor halo inside. Compose Kicker + heading + body inside.
