Text input with an optional mono uppercase label and hint. Warm-black well; the hairline lights phosphor-green on focus.

```jsx
<Input label="nombre clave" placeholder="el sabueso" />
<Input label="frecuencia" invalid hint="canal interferido" defaultValue="—" />
```

Pass `label`, `hint`, and `invalid` (red hairline + red hint). All native `<input>` props pass through. Keep labels and placeholders lowercase.
