# Tasks: voice-dialogue-assistant

**Input**: Design documents from `/specs/001-voice-dialogue-assistant/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL - since no automated test suites were explicitly requested in the feature specification, verification will rely on the manual test flows described in `quickstart.md`.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Paths assume a single project structure using Next.js App Router inside the root folder `src/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project directory structure and configure TypeScript in `/tsconfig.json`
- [x] T002 Initialize `/package.json` and install Next.js, React, React DOM, Framer Motion, and Tailwind CSS dependencies
- [x] T003 [P] Setup Tailwind CSS configuration in `/tailwind.config.js` and global CSS imports in `src/app/globals.css`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T004 Create shared TypeScript interfaces for Session, Message, and VoiceConfig in `src/types/index.ts`
- [x] T005 Setup global layout with fonts and CSS theme variables in `src/app/layout.tsx`
- [x] T006 Implement the core page wrapper that manages the active screen state in `src/app/page.tsx`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Voice Dialogue Configuration and Interaction (Priority: P1) 🎯 MVP

**Goal**: Iniciar la app, ver pantalla de bienvenida, seleccionar la voz y dialogar con la IA en español.

**Independent Test**: Seguir el paso 1, 2 y 3 (conversación básica en español) descritos en `specs/001-voice-dialogue-assistant/quickstart.md`.

### Implementation for User Story 1

- [x] T007 [P] [US1] Create the rounded button and card components in `src/components/ui/Button.tsx` and `src/components/ui/Card.tsx`
- [x] T008 [P] [US1] Create the Welcome Screen layout and Start button component in `src/components/WelcomeScreen.tsx`
- [x] T009 [P] [US1] Create the Voice Config Screen component with Male/Female voice selector in `src/components/VoiceConfigScreen.tsx`
- [x] T010 [US1] Implement custom react hook `useSpeech` for basic Web Speech SpeechRecognition and SpeechSynthesis in `src/hooks/useSpeech.ts`
- [x] T011 [US1] Create the API Route to connect to the language model for dialogue in `src/app/api/chat/route.ts`
- [x] T012 [US1] Create the Dialogue Screen component and render conversation text logs in `src/components/DialogueScreen.tsx`

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently.

---

## Phase 4: User Story 2 - Multilingual Support and Audio Control (Priority: P2)

**Goal**: Soporte multilingüe automático (español/inglés) y controles de silenciar y finalizar charla.

**Independent Test**: Seguir las validaciones de cambio de idioma, mute y finalización detalladas en el paso 3 de `specs/001-voice-dialogue-assistant/quickstart.md`.

### Implementation for User Story 2

- [x] T013 [US2] Extend the Next.js API Route in `src/app/api/chat/route.ts` to analyze the input language and respond in English if needed
- [x] T014 [US2] Update custom hook `useSpeech` in `src/hooks/useSpeech.ts` to dynamically switch the recognition lang and synthesis voices between Spanish and English
- [x] T015 [P] [US2] Create the audio activity indicator component in `src/components/ui/VoiceWave.tsx`
- [x] T016 [US2] Update Dialogue Screen in `src/components/DialogueScreen.tsx` to implement Mute toggle and Finish dialogue action

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently.

---

## Phase 5: User Story 3 - Session Summary and Conversation History (Priority: P3)

**Goal**: Generar resumen al finalizar la charla, almacenar y listar conversaciones previas localmente.

**Independent Test**: Terminar la sesión y validar que se visualice la pantalla de resumen y se persista correctamente en la pantalla de historial (Paso 4 y 5 de `specs/001-voice-dialogue-assistant/quickstart.md`).

### Implementation for User Story 3

- [x] T017 [US3] Implement summary generation logic within Next.js API Route in `src/app/api/chat/route.ts`
- [x] T018 [US3] Create the Summary Screen component to display topic and key points in `src/components/SummaryScreen.tsx`
- [x] T019 [US3] Create the History Screen component and implement LocalStorage retrieval in `src/components/HistoryScreen.tsx`

**Checkpoint**: All user stories should now be independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [x] T020 [P] Implement Framer Motion transitions for screen changes in `src/app/page.tsx`
- [x] T021 Add final styles polish to match sesame.com pastel theme inside `src/app/globals.css`
- [x] T022 Run manual verification suite documented in `specs/001-voice-dialogue-assistant/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories.
- **User Stories (Phase 3+)**: All depend on Foundational phase completion.
  - User stories can then proceed in parallel or sequentially in priority order (P1 → P2 → P3).
- **Polish (Final Phase)**: Depends on all desired user stories being complete.

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories.
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - Integrates with US1.
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - Integrates with US1 and US2.

### Within Each User Story

- Models/Types before services.
- Services/Hooks before endpoints/pages.
- Core implementation before integration.

### Parallel Opportunities

- Setup tasks T003 can run in parallel with general setup.
- User Story 1 components (T007, T008, T009) can be developed in parallel before hooks/API integrations.
- VoiceWave (T015) can be created in parallel during User Story 2.

---

## Parallel Example: User Story 1

```bash
# Launch components development for User Story 1 in parallel:
Task: "Create the rounded button and card components in src/components/ui/Button.tsx and src/components/ui/Card.tsx"
Task: "Create the Welcome Screen layout and Start button component in src/components/WelcomeScreen.tsx"
Task: "Create the Voice Config Screen component with Male/Female voice selector in src/components/VoiceConfigScreen.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories).
3. Complete Phase 3: User Story 1.
4. **STOP and VALIDATE**: Test User Story 1 independently in Spanish.

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready.
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!).
3. Add User Story 2 → Test independently → Deploy/Demo (Multilingual + Mute).
4. Add User Story 3 → Test independently → Deploy/Demo (Summary + History).
5. Apply Phase 6: Polish (Framer Motion transitions, visual refinements).
6. Complete Phase 7: Convergence (Voice lifecycle repair, premium voices, and resilience timeout).
7. Complete Phase 8: Convergence (Voice validation filter, VAD confidence thresholds, and silence debounce).
8. Complete Phase 9: Convergence (Visual Orb redesign, speech error fallbacks, silent no-speech restarts, and logical mute bypass).

---

## Phase 7: Convergence

**Purpose**: Address voice stability issues, premium voice quality selection, and failure resilience.

- [x] T023 [US1] Repair backend chat API Route in `src/app/api/chat/route.ts` to correctly process and parse sequential dialogue message history without throwing errors (partial)
- [x] T024 [US1] Refactor voice lifecycle control inside `src/hooks/useSpeech.ts` and `src/components/DialogueScreen.tsx` to clean and fully restart recognition/synthesis instances on every turn (partial)
- [x] T025 [US1] Update voice selection filter in `src/hooks/useSpeech.ts` to prioritize Google and Natural premium voices for both Spanish and English (partial)
- [x] T026 [US1] Implement a 4-second safety fallback timeout in `src/components/DialogueScreen.tsx` to force transition back to listening state if speech synthesis stalls (partial)

---

## Phase 8: Convergence

**Purpose**: Fix voice sensitivity issues by implementing VAD filtering, text validation, confidence thresholds, and a custom silence debounce.

- [x] T027 [US2] Refactor SpeechRecognition hook in `src/hooks/useSpeech.ts` to use continuous mode and implement a silence debounce timer (1.5s) to detect true end-of-speech (partial)
- [x] T028 [US2] Implement Web Speech API confidence validation (minimum threshold of 0.45) in `src/hooks/useSpeech.ts` to filter out background noise matches (partial)
- [x] T029 [US2] Update DialogueScreen in `src/components/DialogueScreen.tsx` to apply strict text quality validation, ensuring the transcription is substantial before calling the backend (partial)

---

## Phase 9: Convergence

**Purpose**: Execute visual Orb redesign and fix runtime audio error handling (speech synthesis error, logical mute, and silent no-speech restarts).

- [x] T030 [US1] Redesign DialogueScreen in `src/components/DialogueScreen.tsx` to replace the chat bubbles with a central pastel animated Orb representing dialogue states (partial)
- [x] T031 [US1] Optimize voice selection fallback in `src/hooks/useSpeech.ts` to catch SpeechSynthesisErrorEvent and fallback to the first system voice (partial)
- [x] T032 [US1] Refactor SpeechRecognition error and status events in `src/hooks/useSpeech.ts` to restart microphone silently on no-speech errors (partial)
- [x] T033 [US1] Refactor Mute toggle logic in `src/hooks/useSpeech.ts` to pause transcription processing without killing the SpeechRecognition loop (partial)
