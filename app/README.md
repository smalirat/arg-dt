# Potrero Prototype

Prototipo local de un juego de simulación de fútbol construido con React, TypeScript y Vite.

## Flujo actual

1. Al abrir o pulsar **Nueva partida**, se ejecuta `generateLeague()`.
2. La liga completa vive únicamente en memoria del navegador.
3. El usuario elige un club y configura 11 titulares y hasta 7 suplentes.
4. `simularTorneo()` procesa el torneo completo en el cliente.
5. La interfaz muestra campeón, tablas, rendimiento, revalorizaciones y tiempo de cálculo.

## Ejecutar

```bash
npm install
npm run dev
```

## Construir

```bash
npm run build
```

## Arquitectura

- `src/engine/`: motor puro, sin dependencias de React.
- `src/App.tsx`: estado efímero y flujo de la partida.
- `src/styles.css`: interfaz responsive.

Esta separación permite mover `src/engine` a un Web Worker o a un backend en el futuro sin rediseñar la interfaz.
