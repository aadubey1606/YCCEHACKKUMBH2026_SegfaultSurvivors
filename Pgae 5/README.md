# MED-02 — Page 5: Within-Host Infection Simulation (Standalone Project)

HackKumbh 2026 · Problem Statement **MED-02**: *"Predictive pathogen escape, host-entry and in-body tropism simulator."*

Self-contained React + Vite + Tailwind CSS project implementing **Page 5 – Within-Host Infection Simulation** with a genuine **4th-order Runge-Kutta (RK4)** coupled ODE compartment solver across Lung (`L`), Liver (`H`), Kidney (`K`), and Bloodstream (`B`).

## Run Independently (Port 5175)

```bash
cd "C:/Users/Bhargavi hiwale/Downloads/Pgae 5"
npm install
npm run dev
```

Open `http://127.0.0.1:5175/` or `http://127.0.0.1:5175/organ-simulator`.

## Production Build

```bash
npm run build
```

## Environment Variables (`.env`)

```env
VITE_API_BASE_URL=
VITE_USE_DEMO_DATA=true
VITE_APP_NAME=MED-02 Pathogen Advisor
```
