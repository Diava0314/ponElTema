# Research and Decisions: voice-dialogue-assistant

**Feature**: voice-dialogue-assistant | **Date**: 2026-06-22

Este documento recopila las decisiones tecnológicas, análisis de compatibilidad y justificaciones de diseño para la plataforma de diálogo por voz "!! Pon el tema !!".

## 1. Web Speech API (SpeechRecognition & SpeechSynthesis)

### Análisis de Viabilidad y Soporte
La Web Speech API proporciona dos interfaces principales que operan de manera local en el cliente sin costo:
- `SpeechRecognition` (o `webkitSpeechRecognition` en Safari/Chrome): Transcribe la voz a texto en tiempo real.
- `SpeechSynthesis`: Convierte texto a voz utilizando las voces instaladas en el sistema operativo del usuario.

| Aspecto | Comportamiento en Navegadores | Solución / Fallback |
| :--- | :--- | :--- |
| **Compatibilidad** | Soportado en Chrome, Edge y Safari. Soporte parcial o nulo en Firefox para `SpeechRecognition`. | Si `SpeechRecognition` no está disponible, se presentará un fallback interactivo de chat por teclado (entrada de texto). |
| **Permisos** | Requiere permiso explícito del micrófono por parte del navegador. | Captura de error de permisos nativos para mostrar un modal pastel con instrucciones claras. |
| **Selección de Voces** | `window.speechSynthesis.getVoices()` es asíncrono y varía según el OS (Android, iOS, macOS, Windows, Linux). | Implementar un listener del evento `voiceschanged`. Filtrar voces por idioma (`es-*` y `en-*`) y buscar metadatos o nombres que identifiquen voces masculinas/femeninas (e.g. "Google español", "Microsoft Sabina", "Daniel", etc.). |

---

## 2. Detección Automática de Idioma

### Mecanismo de Detección Multilingüe
El requerimiento funcional exige que si el usuario habla en inglés, el sistema debe cambiar y responder en inglés automáticamente.
Con la Web Speech API nativa, el objeto `SpeechRecognition` requiere configurar una propiedad `lang` fija (e.g., `es-ES` o `en-US`) para el reconocimiento óptimo. Cambiar dinámicamente el idioma del reconocedor a mitad de frase no es soportado de forma nativa en una sola instancia continua.

### Decisión de Diseño:
Implementaremos una estrategia de **Detección Post-Transcripción asistida por el modelo de IA**:
1. El reconocedor de voz se iniciará por defecto configurado para escuchar en español (`es-ES`) o inglés (`en-US`), o un modo de reconocimiento continuo bilingüe si el navegador lo permite.
2. Como alternativa más robusta, el motor capturará el texto. Si el texto transcribible por el reconocedor contiene palabras o patrones claros en inglés (o si el modelo de lenguaje en `/api/chat` determina con alta probabilidad que el usuario ha cambiado a inglés basándose en la transcripción), la API de IA responderá en inglés.
3. El frontend leerá la respuesta de la IA. Si la respuesta está en inglés, la voz del sintetizador (`SpeechSynthesis`) cambiará automáticamente al idioma de destino inglés (`en-US`), aplicando el mismo género seleccionado (masculino/femenino).
4. El reconocedor de voz ajustará su parámetro `lang` a `en-US` para el siguiente turno de conversación, asegurando que la captura posterior sea óptima. Si el usuario vuelve a hablar en español, el ciclo se repite a la inversa.

---

## 3. Resolución de la Interacción de Voz (VAD vs Push-to-Talk)

### Decisión:
Se implementará un modo **Manos Libres con Detección Automática de Actividad de Voz (VAD)**. 

### Justificación:
- **Experiencia de Usuario**: Una conversación fluida al estilo de sesame.com se beneficia enormemente de la naturalidad de hablar sin mantener presionado un botón.
- **Control de Privacidad**: Para solucionar los problemas de ruidos accidentales o momentos donde el usuario no desea que se le escuche, se implementa el botón de **Mute (Silencio)** obligatorio en la Pantalla 3, el cual detiene el objeto `SpeechRecognition` inmediatamente.
- **Flujo**:
  1. La IA habla. El micrófono se apaga temporalmente mientras la IA sintetiza la respuesta para evitar eco.
  2. La IA termina de hablar. El micrófono se activa automáticamente.
  3. El usuario habla. Al detectar un silencio continuo mayor a 1.5 segundos, el reconocedor gatilla el fin del habla, detiene la captura y envía el texto a la API.

---

## 4. Alternativas Consideradas y Rechazadas

### 1. APIs de Pago (OpenAI Whisper + ElevenLabs / Gemini Live)
- *Por qué se rechazaron*: Incrementan la complejidad del backend, introducen costos recurrentes por uso de API, y requieren manejar llaves de API sensibles en producción para un MVP simple.
- *Decisión*: Usar Web Speech API nativa es 100% gratuito y suficiente para una interfaz interactiva de aprendizaje.

### 2. Reconocimiento de Voz Continuo en una sola instancia multilingüe
- *Por qué se rechazó*: La mayoría de los navegadores móviles y navegadores de escritorio (excepto implementaciones específicas) fallan o tienen baja precisión si no se define la propiedad `lang` explícitamente en el objeto `SpeechRecognition`.
- *Decisión*: Alternar la propiedad `lang` dinámicamente en el frontend en base al flujo conversacional dictado por la IA.
