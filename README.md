# AirZone Controller

> **Cliente no oficial e independiente.** Este proyecto no está afiliado, asociado, autorizado ni respaldado por Airzone. Ver [Disclaimer](#disclaimer).

Aplicación web (y APK Android) para controlar una instalación de climatización **AirZone** desde una interfaz propia, sin depender de la app oficial. Se conecta directamente a la API local del controlador AirZone que tengas en casa y permite gestionar todas las zonas: encender/apagar, ajustar la temperatura de consigna, cambiar el ángulo de salida del aire, configurar el apagado automático y aplicar parámetros de forma global a todas las zonas a la vez.

## Funcionalidades

- Configuración del servidor (protocolo, IP/dominio y puerto) persistente en LocalStorage.
- Dashboard con una card por zona, ordenadas primero por estado (encendidas arriba) y luego por `zoneID`.
- Por cada zona:
  - Lectura de temperatura ambiente y humedad.
  - Slider de consigna con los rangos y el step (`temp_step`) que devuelve la API.
  - Selector de ángulo de salida para frío y para calor (resalta el label cuando hay demanda).
  - Selector de apagado automático (Off, 30, 60, 90 min).
  - Indicadores visuales de estado (ventilador, demanda de frío/calor, ventana abierta).
  - Botón ON/OFF.
- Card global "Todas las zonas" que aplica cambios a todo el sistema vía `zoneID: 0`.
- Refresco automático cada 5 segundos con animación del botón "Actualizar" durante el poll.
- Updates optimistas (la UI reacciona al instante y se reconcilia con el servidor en el siguiente poll).

## Stack tecnológico

| Capa | Tecnología |
|---|---|
| Framework UI | React 19 |
| Lenguaje | TypeScript |
| Bundler / dev server | Vite 8 |
| Estilos | Tailwind CSS 4 (vía `@tailwindcss/vite`) |
| Empaquetado móvil | Capacitor 8 (`@capacitor/core`, `@capacitor/android`) |
| HTTP nativo Android | Plugin `CapacitorHttp` (parchea `fetch` para usar la pila HTTP nativa de Android, evitando CORS) |
| Proxy de desarrollo | Plugin custom en `vite.config.ts` con `node:http` / `node:https` |

## Arquitectura

```
src/
├── App.tsx                     # Estado raíz: si no hay servidor configurado, IPConfig; si lo hay, Dashboard
├── components/
│   ├── AngleSelector.tsx       # Grupo de botones tipo radio para ángulos de salida
│   ├── Dashboard.tsx           # Grid responsivo + ordenación de zonas
│   ├── GlobalControlCard.tsx   # Card que aplica cambios a TODAS las zonas (zoneID=0)
│   ├── Header.tsx              # Barra superior con IP/dominio y botón de refresco
│   ├── IPConfig.tsx            # Formulario protocolo + host + puerto
│   ├── ModeSelector.tsx        # Selector de modo HVAC con iconos
│   ├── PowerButton.tsx         # Botón circular ON/OFF
│   ├── SleepSelector.tsx       # Selector de apagado automático
│   ├── TemperatureSlider.tsx   # Slider de consigna con formato adaptado al step
│   ├── ZoneCard.tsx            # Card individual de una zona
│   └── ZoneStatusIcons.tsx     # Iconos de estado del ventilador
├── hooks/
│   ├── useLocalStorage.ts      # Persistencia con sincronización entre pestañas
│   └── useZones.ts             # Fetch + actualización optimista + polling de 5s
├── services/
│   └── airzoneApi.ts           # GET y PUT al endpoint /api/v1/hvac
└── types/
    └── airzone.ts              # Tipos Zone, HvacApiResponse, ZoneUpdatePayload
```

### Modelo de comunicación

- **GET** `http://<host>:<puerto>/api/v1/hvac?systemid=1&zoneid=0` → devuelve todas las zonas.
- **PUT** `http://<host>:<puerto>/api/v1/hvac` con body `{ systemID, zoneID, <parámetro> }`.
- `zoneID: 0` en un PUT aplica el cambio a todas las zonas del sistema.

En **desarrollo** las peticiones se enrutan por un proxy local (`/airzone-api`) para evitar problemas de CORS; en **producción (APK)** se usa `CapacitorHttp`, que ejecuta las llamadas con la pila nativa de Android.

## Configuración del entorno

Requisitos para desarrollo web:
- Node.js 20+ y npm.

Requisitos adicionales para compilar el APK:
- Android Studio (incluye su propio JDK 17 bundleado).
- Android SDK con las plataformas 34+ y build-tools 34+ instaladas.

## Comandos

### Desarrollo

Servidor de Vite con HMR en `http://localhost:5173`:

```bash
npm install
npm run dev
```

El proxy interno enruta las llamadas a la API AirZone según el header `x-airzone-ip` que envía el frontend (URL configurada por el usuario en el formulario inicial).

### Producción (build web)

Type-check + bundle en `dist/`:

```bash
npm run build
```

Para previsualizar el build localmente:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Generar el APK Android

### Preparación del proyecto nativo (solo la primera vez)

Si todavía no existe la carpeta `android/`:

```bash
npm install
npm run build
npx cap add android
```

### Ciclo de trabajo cuando cambia el código

```bash
npm run build && npx cap sync android
```

`cap sync` copia el contenido de `dist/` dentro del proyecto Android y refresca los plugins.

### Compilar el APK debug por CLI

```bash
cd android
JAVA_HOME="/Applications/Android Studio.app/Contents/jbr/Contents/Home" \
ANDROID_HOME="$HOME/Library/Android/sdk" \
./gradlew assembleDebug
```

El APK se genera en:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

### Compilar el APK desde Android Studio

```bash
npx cap open android
```

Y dentro de Android Studio: `Build → Build Bundle(s) / APK(s) → Build APK(s)`.

### Instalar el APK en el móvil

Por USB con depuración activada:

```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```

O transfiriendo el `.apk` al móvil (Google Drive, AirDrop, correo…) y abriéndolo desde el explorador de archivos.

## Notas

- El APK debug está firmado con la clave de debug de Android y muestra un aviso al instalarse. Para distribuirlo (o evitar el aviso) hay que generar un APK release con keystore propia.
- El móvil debe estar en la **misma red local** que el servidor AirZone.
- Para entornos con HTTPS y certificados autofirmados, el proxy de desarrollo ya admite estos certificados (`rejectUnauthorized: false`).

## Licencia

Copyright (c) 2026 Jordi Girones. **All Rights Reserved.**

Este es un proyecto personal de uso exclusivo de su autor. **No se concede ninguna licencia de uso, copia, modificación, distribución ni explotación** del código fuente, en todo o en parte, sin autorización previa por escrito del titular del copyright. El hecho de que el repositorio sea visible públicamente no implica licencia de uso.

Ver el archivo [LICENSE](LICENSE) para los términos completos.

## Disclaimer

Este proyecto es un **cliente no oficial e independiente** que se comunica con la API HTTP local expuesta por los sistemas de climatización Airzone. **No está afiliado, asociado, autorizado, respaldado por, ni en modo alguno oficialmente conectado con Corporación Empresarial Altra S.L. (Airzone)** ni con ninguna de sus filiales o subsidiarias.

«Airzone» y los nombres de productos relacionados son marcas comerciales de sus respectivos propietarios y se utilizan aquí únicamente con fines descriptivos y de interoperabilidad.

El software se proporciona "tal cual", sin garantía de ningún tipo. Su uso es bajo la exclusiva responsabilidad del usuario.
