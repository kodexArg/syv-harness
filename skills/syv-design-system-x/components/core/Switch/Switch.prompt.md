Toggle switch — warm-black track that fills phosphor-green when on, with an optional trailing label.

```jsx
<Switch defaultChecked>vigilancia activa</Switch>
<Switch checked={on} onChange={e => setOn(e.target.checked)}>modo clandestino</Switch>
```

Controlled (`checked` + `onChange`) or uncontrolled (`defaultChecked`). Pass `disabled` to dim. Label text stays lowercase.
