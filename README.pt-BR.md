<p align="center"><img src="assets/demo.gif" alt="ARA 1053 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1053 logo" width="120"></p>

# ARA 1053 — Guardião de Resíduos

**Perigoso, inflamável, biológico — severidade e a primeira ação, antes de virar incidente.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1053/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1053 protege pessoas e lugares dos riscos de resíduos: a partir de notas 0–10 de perigo / inflamável / biológico por depósito, mais volume, dias armazenado e contenção, ele calcula uma severidade ponderada, classifica baixo / moderado / alto / crítico, acha o risco dominante e monta um plano de prevenção em ordem de prioridade.

- Matriz de riscos de contenção (perigoso / inflamável / biológico) com células de severidade
- Resíduo sem contenção e armazenado há muito tempo sobe a severidade — visivelmente
- Plano de prevenção por depósito guiado pelo risco dominante
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código

## Interface

![ARA 1053](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript no Node 22+, zero dependências)

```bash
./bin/ara1053 demo
./bin/ara1053 assess exemplo/itens.json
./bin/ara1053 grafico assets/grafico.svg
./bin/ara1053 serve   # http://127.0.0.1:10530
make check
```

## Demo determinística

```text
ARA 1053 — Waste Guardian (demo, 2026-12-17)
- Battery cage     severity 6.70 high     hazardous 9.0 flammable 4.0 biological 1.0 -> contain, isolate, licensed, remove_old
- Used oil tank    severity 6.50 high     hazardous 6.0 flammable 7.0 biological 2.0 -> contain, no_ignition, extinguisher
- Solvent drums    severity 6.30 high     hazardous 8.0 flammable 9.0 biological 0.0 -> no_ignition, extinguisher, inspect
- Medical waste    severity 5.70 high     hazardous 6.0 flammable 2.0 biological 9.0 -> seal, cold_chain, inspect
- Paint store      severity 5.50 high     hazardous 7.0 flammable 6.0 biological 1.0 -> isolate, licensed, remove_old
5 stores · mean severity 6.14 · 5 high/critical · worst Battery cage
```

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | {"ok":true,"agente":"ara1053","porta":10530} |
| GET | `/api/demo` | avaliação da demo determinística |
| POST | `/api/assess` | avalia {"items":[...]} (notas 0–10) |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

Organizador local de prevenção a partir de notas que você fornece. **Não** substitui empresas licenciadas de resíduos perigosos, normas de segurança contra incêndio nem órgãos ambientais. Em vazamento, fogo ou exposição, saia do local e ligue para a emergência.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
