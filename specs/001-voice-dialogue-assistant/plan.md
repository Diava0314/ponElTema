# Implementation Plan: voice-dialogue-assistant

**Branch**: `001-voice-dialogue-assistant` | **Date**: 2026-06-22 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-voice-dialogue-assistant/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

La aplicación "!! Pon el tema !!" es una plataforma web interactiva de diálogo por voz y aprendizaje de idiomas construida sobre Next.js (App Router). El sistema capturará el habla del usuario utilizando la Web Speech API nativa (`SpeechRecognition`) de forma local en el navegador, enviará la transcripción a una API interna (`/api/chat`) para interactuar con la IA de forma contextualizada, y finalmente reproducirá la respuesta de la IA usando `window.speechSynthesis` filtrada según el género de voz seleccionado por el usuario. El diseño de la interfaz emula la fluidez, los tonos pasteles y la estética lúdica y minimalista de sesame.com.

## Technical Context

**Language/Version**: TypeScript 5.x / Next.js 14+ (App Router)

**Primary Dependencies**: React 18+, Framer Motion (para animaciones y transiciones de voz), Tailwind CSS o CSS Modules (para diseño minimalista con bordes redondeados y colores pasteles).

**Storage**: LocalStorage o IndexedDB en el cliente para el historial de conversaciones.

**Testing**: Jest + React Testing Library para componentes y hooks de voz.

**Target Platform**: Navegadores Web Modernos de escritorio y móviles con soporte completo para la Web Speech API (Chrome, Safari, Edge).

**Project Type**: Web Application

**Performance Goals**: Latencia de respuesta de IA inferior a 2.0 segundos; transiciones de pantalla a 60 fps; inicio inmediato del sintetizador de voz.

**Constraints**: Sin costos de API para Speech-to-Text y Text-to-Speech (uso de Web Speech API local). Detección automática del idioma inglés para interactuar en modo bilingüe.

**Scale/Scope**: SPA de 5 pantallas basada en estados reactivos dentro de Next.js.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Modularidad**: Aprobado. El diseño separa la interfaz de usuario en componentes de pantalla dedicados (`components/*`) y la lógica de voz en un hook custom (`hooks/useSpeech.ts`).
- **Clean Code**: Aprobado. La lógica de negocio de la IA se aísla en la API de Next.js (`/api/chat`) y el estado UI se maneja mediante hooks.
- **Tipado**: Aprobado. Se utiliza TypeScript estricto para definir las estructuras de las conversaciones y configuraciones de voz.
- **Optimización**: Aprobado. El procesamiento de voz nativo en el cliente evita llamadas pesadas de audio a servidores externos, reduciendo la carga y latencia.

## Project Structure

### Documentation (this feature)

```text
specs/001-voice-dialogue-assistant/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
│   └── chat-api.md      # API contract for the chat route
└── checklists/
    └── requirements.md  # Spec checklist
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx         # Global layout with modern fonts and pastel theme variables
│   ├── page.tsx           # Single Page Application manager (manages active screen state)
│   ├── api/
│   │   └── chat/
│   │       └── route.ts   # Next.js API Route for AI integration and summary generation
│   └── globals.css        # Global CSS, Tailwind configurations, and sesame.com utility classes
├── components/
│   ├── WelcomeScreen.tsx  # Screen 1: Welcome title & Start button
│   ├── VoiceConfigScreen.tsx # Screen 2: Voice selection (Male / Female)
│   ├── DialogueScreen.tsx # Screen 3: Conversation panel with mute/finish buttons
│   ├── SummaryScreen.tsx  # Screen 4: Topic & Key points summary display
│   ├── HistoryScreen.tsx  # Screen 5: Past dialogues list & Menu for future features
│   └── ui/
│       ├── Button.tsx     # Reusable rounded pastel button
│       ├── Card.tsx       # Soft-shadow container cards
│       └── VoiceWave.tsx  # Voice input visual activity indicator
├── hooks/
│   └── useSpeech.ts       # React Hook encapsulating SpeechRecognition & SpeechSynthesis logic
└── types/
    └── index.ts           # Shared TypeScript interfaces (Session, Message, VoiceConfig)
```

**Structure Decision**: Hemos adoptado la Option 1 adaptada a un proyecto web SPA en Next.js. Todo el código frontend reside bajo `src/components` y `src/app` para optimizar la modularidad y escalabilidad.

## Complexity Tracking

*No active violations detected. Implementation adheres to project conventions.*
