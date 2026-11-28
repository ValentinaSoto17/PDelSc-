# RN2 — Herramientas del Celular

Aplicación móvil desarrollada con **React Native + Expo** que demuestra el uso de las principales herramientas nativas del celular.

## 🎯 Herramientas incluidas

- 📷 **Cámara** — Tomar fotos con la cámara del dispositivo
- 📱 **Lector QR** — Escanear códigos QR y de barras en tiempo real
- 📍 **GPS** — Obtener latitud, longitud y altitud actual
- 🌀 **Acelerómetro** — Visualizar los 3 ejes de movimiento
- 🧭 **Giroscopio** — Visualizar la rotación en los 3 ejes
- 🔐 **Biometría** — Autenticación con huella digital o reconocimiento facial

## 🛠️ Tecnologías utilizadas

| Tecnología | Versión | Para qué |
|---|---|---|
| React Native | 0.86.3 | Framework móvil |
| Expo | SDK 57 | Entorno de desarrollo |
| Expo Router | 57.x | Navegación entre pantallas |
| TypeScript | 6.0.3 | Tipado estático |
| expo-camera | 57.0.6 | Cámara y escaneo QR |
| expo-location | 57.0.22 | GPS |
| expo-sensors | 57.0.3 | Acelerómetro y giroscopio |
| expo-local-authentication | 57.0.3 | Biometría |

## 📂 Estructura del proyecto

```
RN2_Herramientas/
├── src/
│   ├── app/                      # Rutas (Expo Router)
│   │   ├── _layout.tsx           # Layout principal + tema
│   │   ├── index.tsx             # Menú de herramientas
│   │   ├── camara.tsx            # 📷 Cámara
│   │   ├── qr.tsx                # 📱 Lector QR
│   │   ├── gps.tsx               # 📍 GPS
│   │   ├── acelerometro.tsx      # 🌀 Acelerómetro
│   │   ├── giroscopio.tsx        # 🧭 Giroscopio
│   │   └── biometria.tsx         # 🔐 Biometría
│   ├── components/               # Componentes reutilizables
│   ├── context/
│   │   └── ThemeContext.tsx      # Contexto del tema claro/oscuro
│   └── services/                 # Servicios (vacía por ahora)
├── assets/                       # Imágenes y recursos
├── app.json                      # Configuración de Expo
├── eas.json                      # Configuración de EAS Build
├── .npmrc                        # Configuración de npm
├── package.json
└── tsconfig.json
```

## 🚀 Cómo ejecutar en desarrollo

### Requisitos
- Node.js 18+
- App **Expo Go** en el celular (SDK 57)
- Celular y PC en la **misma red WiFi**

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Arrancar el servidor de desarrollo
npx expo start

# 3. Escanear el QR con Expo Go desde el celular
```

## 📦 Generar el APK

```bash
# Compilar en la nube con EAS
eas build -p android --profile preview
```

El APK se descarga desde el dashboard de Expo: https://expo.dev/accounts/valentinapsoto/projects/RN2_Herramientas/builds

## 🎨 Características de diseño

- ✅ **Modo claro/oscuro** automático (detecta el tema del sistema) y manual (botón toggle)
- ✅ **Responsive** (se adapta a distintos tamaños de pantalla)
- ✅ **Diseño limpio** con tarjetas, sombras suaves y colores consistentes
- ✅ **Sin `alert` nativo** (mensajes propios en pantalla)
- ✅ **Estructura modular** (cada herramienta en su propio archivo)

## 🔐 Permisos solicitados

La app pide permisos al usuario para:

- **Cámara** → para la cámara y el lector QR
- **Ubicación** → para el GPS
- **Biometría** → para el sensor de huella / Face ID

Cada permiso se solicita **en el momento** en que el usuario entra a la herramienta correspondiente (no al abrir la app).

## 👩‍💻 Autora

**Valentina Pilar Soto**  
Estudiante de 7mo año de secundaria técnica  
GitHub: [ValentinaSoto17](https://github.com/ValentinaSoto17)