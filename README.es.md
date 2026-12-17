<p align="center"><img src="assets/demo.gif" alt="ARA 1053 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1053 logo" width="120"></p>

# ARA 1053 — Guardián de Residuos

**Peligroso, inflamable, biológico — severidad y la primera acción, antes de que sea un incidente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1053/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1053 protege a personas y lugares de los riesgos de residuos: a partir de notas 0–10 de peligro / inflamable / biológico por almacén, más volumen, días almacenado y contención, calcula una severidad ponderada, clasifica bajo / moderado / alto / crítico, encuentra el riesgo dominante y arma un plan de prevención en orden de prioridad.

- Matriz de riesgos de contención (peligroso / inflamable / biológico) con celdas de severidad
- Residuo sin contención y almacenado mucho tiempo sube la severidad — visiblemente
- Plan de prevención por almacén guiado por el riesgo dominante
- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1053](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutar

Sin dependencias externas. Solo biblioteca estándar. (TypeScript en Node 22+, cero dependencias)

```bash
./bin/ara1053 demo
./bin/ara1053 assess exemplo/itens.json
./bin/ara1053 grafico assets/grafico.svg
./bin/ara1053 serve   # http://127.0.0.1:10530
make check
```

## Demo determinista

```text
ARA 1053 — Waste Guardian (demo, 2026-12-17)
- Battery cage     severity 6.70 high     hazardous 9.0 flammable 4.0 biological 1.0 -> contain, isolate, licensed, remove_old
- Used oil tank    severity 6.50 high     hazardous 6.0 flammable 7.0 biological 2.0 -> contain, no_ignition, extinguisher
- Solvent drums    severity 6.30 high     hazardous 8.0 flammable 9.0 biological 0.0 -> no_ignition, extinguisher, inspect
- Medical waste    severity 5.70 high     hazardous 6.0 flammable 2.0 biological 9.0 -> seal, cold_chain, inspect
- Paint store      severity 5.50 high     hazardous 7.0 flammable 6.0 biological 1.0 -> isolate, licensed, remove_old
5 stores · mean severity 6.14 · 5 high/critical · worst Battery cage
```

## Ejemplo de entrada

Consulta [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | {"ok":true,"agente":"ara1053","porta":10530} |
| GET | `/api/demo` | evaluación de la demo determinista |
| POST | `/api/assess` | evalúa {"items":[...]} (notas 0–10) |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Organizador local de prevención a partir de notas que aportas. **No** sustituye a empresas autorizadas de residuos peligrosos, normas de seguridad contra incendios ni organismos ambientales. Ante fugas, fuego o exposición, sal del lugar y llama a emergencias.

## Licencia

MIT © 2026 allyxzs. Consulta [LICENSE](LICENSE).
