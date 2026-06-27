The SyV brand logo — the unrepeatable aesthetic exception. A cross (the Church) crowning sergeant chevrons (rank), beside the wordmark in the military stencil font, with the mono kicker line tucked below, almost underlining it.

```jsx
<Logo />                          {/* militar — white cross + olive/neon chevrons */}
<Logo variant="argentina" />      {/* celeste cross + white·dark·celeste chevrons, badges close */}
<Logo size="lg" />
<Logo size="sm" wordmark={false} />   {/* mark only */}
```

Variants: `militar` (default) and `argentina`. Sizes `sm / md / lg`. The kicker sits below the wordmark. This is the ONLY place the stencil font (`--syv-font-logo`) is used — never headings or UI.
