# Walkthrough: voice-dialogue-assistant

**Feature**: voice-dialogue-assistant | **Date**: 2026-06-22

Este documento detalla el trabajo realizado para el desarrollo de la aplicación de diálogo interactivo por voz **"!! Pon el tema !!"**.

## 1. Cambios Realizados y Estructura del Código

Se ha implementado una aplicación web SPA (Single Page Application) modular en Next.js (App Router) y TypeScript utilizando Tailwind CSS y Framer Motion para lograr una interfaz minimalista, fluida e interactiva de tonos pasteles inspirada en la estética de sesame.com.

### Módulos Principales:
1. **Modelos de Datos y Tipos**:
   - [index.ts](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/types/index.ts): Contiene los contratos de interfaces TypeScript (`VoiceConfig`, `Message`, `DialogueSession`, y `ScreenState`).
2. **Componente Controlador de Estados SPA**:
   - [page.tsx](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/app/page.tsx): Maneja las transiciones animadas de pantallas utilizando `AnimatePresence` y la sincronización con el almacenamiento local (`localStorage`).
3. **Lógica de Entrada y Salida de Voz**:
   - [useSpeech.ts](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/hooks/useSpeech.ts): Hook customizado que envuelve de forma segura y reactiva las interfaces nativas del navegador `SpeechRecognition` y `SpeechSynthesis`, controlando el silenciamiento y la alternancia dinámica de voces masculinas/femeninas e idiomas (ES/EN).
4. **Pantallas y Componentes UI (Estilo Sesame)**:
   - [Button.tsx](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/components/ui/Button.tsx): Botones adaptables con tonos pasteles y micro-escalado.
   - [Card.tsx](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/components/ui/Card.tsx): Tarjetas suaves con sombras sutiles.
   - [VoiceWave.tsx](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/components/ui/VoiceWave.tsx): Visualizador animado del estado de habla activa.
   - [WelcomeScreen.tsx](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/components/WelcomeScreen.tsx): Bienvenida limpia y botón destacado.
   - [VoiceConfigScreen.tsx](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/components/VoiceConfigScreen.tsx): Tarjetas interactivas de voz femenina/masculina.
   - [DialogueScreen.tsx](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/components/DialogueScreen.tsx): Chat por voz manos libres (VAD) bilingüe con fallbacks de entrada por teclado, mute y cierre.
   - [SummaryScreen.tsx](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/components/SummaryScreen.tsx): Renderización estructurada de las ideas principales conversadas.
   - [HistoryScreen.tsx](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/components/HistoryScreen.tsx): Lista cronológica con resúmenes colapsables y placeholders estéticos de próximas funcionalidades.

---

## 2. API Routes en Next.js

Para interactuar con la IA de forma aislada e inteligente:
- **Diálogo conversacional**: [route.ts (chat)](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/app/api/chat/route.ts) procesa el flujo y retorna la respuesta con el idioma detectado basado en el habla del usuario.
- **Sintetizador de resumen**: [route.ts (summary)](file:///home/diavanera/Programacion/lenguajes/JavaScript/ponElTema/src/app/api/chat/summary/route.ts) extrae el tema y enumera de 2 a 4 ideas principales discutidas.

---

## 3. Estabilidad y Resiliencia (Mejoras de Convergencia)

Se han solucionado problemas de congelamiento, optimizado la experiencia auditiva y mitigado el ruido ambiental:
- **Integración de Gemini 1.5 Flash**: Las API routes ahora detectan la clave `GEMINI_API_KEY` provista en `.env.local` y realizan peticiones directas de contenido estructurado para devolver respuestas fluidas y resúmenes automáticos inteligentes, manteniendo un fallback heurístico robusto local en caso de error.
- **Mapeo de Historial**: Se resolvió la compatibilidad con el backend mapeando adecuadamente el flujo alterno de roles exigidos por la API de Gemini (e.g. mapear el rol `"assistant"` a `"model"`).
- **Limpieza de Hardware de Voz**: El hook `useSpeech.ts` ahora detiene y libera de forma síncrona el micrófono y cualquier cola de reproducción antes de cambiar de turno conversacional para evitar colisiones de hardware.
- **Filtro de Voces Premium**: Se reescribió el algoritmo de selección de voces de síntesis para priorizar aquellas que contengan la firma `Google` o `Natural` (para español e inglés).
- **Timeout de Resiliencia de 4 segundos**: `DialogueScreen.tsx` implementa un temporizador de escape que fuerza el estado de vuelta a escuchando si el motor del sintetizador de voz se traba al procesar o iniciar el habla.
- **Debounce de Silencio y VAD Custom**: Se configuró `SpeechRecognition` en modo continuo y se desarrolló un temporizador de silencio adaptativo de 1.5 segundos en `useSpeech.ts` que permite pausas naturales de respiración sin interrumpir al usuario.
- **Filtro de Confianza de Entrada (VAD Threshold)**: Se implementó un filtro que descarta de forma autónoma transcripciones con confianza inferior a 0.45 para mitigar la captura de ruido incidental o clicks de fondo.
- **Validación de Sustancia Léxica**: `DialogueScreen.tsx` ahora valida que la transcripción capture palabras de contenido real y descarta ruidos cortos o muletillas de una letra antes de gatillar la interacción con la API.
- **Orbe Visual Central e Interactiva**: Se eliminaron por completo las burbujas e historial de chat. Se programó un Orbe Central minimalista de colores pasteles que utiliza transiciones de `framer-motion` para reaccionar a los estados conversacionales (respiración en "Escuchando", rotación geométrica en "Procesando", escalado de voz aleatorio en "Hablando" y pulso estático en "Silenciado").
- **Fallback robusto de Síntesis en Linux**: Ante un `SpeechSynthesisErrorEvent` (excepción común en Linux/Firefox), `useSpeech.ts` captura el error e inmediatamente intenta hablar usando `voices[0]` como último recurso de fallback.
- **Reinicio Silencioso 'no-speech'**: Si la API de reconocimiento lanza un error de silencio ('no-speech'), el sistema reinicia el ciclo de escucha de manera silenciosa y transparente sin interrumpir al usuario.
- **Silenciado Lógico (Bypass Mute)**: Activar el Mute no destruye el ciclo de SpeechRecognition del navegador (evitando latencia de reinicio de hardware). En su lugar, el sistema mantiene el loop activo pero ignora lógicamente los resultados de transcripción en `onresult`.

---

## 4. Validación y Compilación de Producción

Se ha validado la compilación y tipados de producción utilizando Next.js:
- **Estado**: Exitoso (`Compiled successfully`)
- **Variables**: Integración de archivo `.env.local` con clave de entorno para Gemini.
- **Tipo de rutas compiladas**:
  - Estructura principal `/`: Estática (SPA fluida en el cliente)
  - Endpoints `/api/chat` y `/api/chat/summary`: Dinámicos bajo demanda
- **Auditoría de Tipos y Linter**: Pasada sin advertencias ni errores.
