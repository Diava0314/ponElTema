# Data Model and State Transitions: voice-dialogue-assistant

**Feature**: voice-dialogue-assistant | **Date**: 2026-06-22

Este documento detalla las estructuras de datos y el modelo de estados que rige la aplicación "!! Pon el tema !!". Al ser una SPA local con persistencia en el cliente, estas estructuras se gestionan en el estado de React y se persisten usando LocalStorage.

## 1. Entidades de Datos

### `VoiceConfig` (Configuración de Voz)
Representa la configuración de salida de audio seleccionada por el usuario.
- **Campos**:
  - `gender`: `"male"` | `"female"` (Establecido en la Pantalla 2).
  - `lang`: `"es-ES"` | `"en-US"` (Se adapta dinámicamente según el idioma activo del diálogo).
- **Reglas de Validación**:
  - `gender` debe ser estrictamente uno de los dos valores permitidos.

### `Message` (Mensaje Individual)
Representa una intervención dentro del diálogo.
- **Campos**:
  - `id`: `string` (UUID único del mensaje).
  - `role`: `"user"` | `"assistant"`
  - `text`: `string` (Contenido transcrito o generado).
  - `timestamp`: `number` (Timestamp Unix del mensaje).

### `DialogueSession` (Sesión de Diálogo)
Representa una sesión completa de conversación que se guarda en el historial.
- **Campos**:
  - `id`: `string` (UUID único de la sesión).
  - `date`: `string` (Fecha de la sesión en formato ISO `YYYY-MM-DD HH:mm`).
  - `voiceConfig`: `VoiceConfig` (Configuración de voz usada en la sesión).
  - `topic`: `string` (Tema principal identificado/discutido).
  - `messages`: `Message[]` (Historial ordenado de los mensajes intercambiados).
  - `summary`: `string` (Resumen sintetizado con los puntos clave generados por la IA al finalizar).
- **Reglas de Validación**:
  - `topic` no puede ser vacío.
  - `messages` debe contener al menos 2 mensajes (la pregunta inicial de la IA y la respuesta del usuario).
  - `summary` debe generarse únicamente al finalizar la charla.

---

## 2. Transiciones de Estado de la SPA

La aplicación se implementará como una SPA con las siguientes transiciones de pantalla principales:

```mermaid
stateDiagram-v2
    [*] --> WELCOME : Cargar aplicación
    WELCOME --> CONFIG : Presionar "Comenzar"
    CONFIG --> DIALOGUE : Seleccionar Voz (Femenina/Masculina)
    DIALOGUE --> SUMMARY : Presionar "Finalizar Charla"
    SUMMARY --> HISTORY : Presionar "Ver Historial" o "Continuar"
    HISTORY --> CONFIG : Presionar "Nueva Conversación"
```

### Estados y Eventos de Pantalla

| Estado (Pantalla) | Datos Asociados | Acciones Posibles | Siguiente Estado |
| :--- | :--- | :--- | :--- |
| **WELCOME** (Pantalla 1) | Ninguno | Iniciar configuración | **CONFIG** |
| **CONFIG** (Pantalla 2) | Selección de Voz (Femenina / Masculina) | Confirmar selección | **DIALOGUE** |
| **DIALOGUE** (Pantalla 3) | Sesión activa, lista de mensajes, estado de mute | Mute/Desmute micrófono, Terminar conversación | **SUMMARY** |
| **SUMMARY** (Pantalla 4) | Sesión finalizada actual (Tema y Resumen) | Ir al historial | **HISTORY** |
| **HISTORY** (Pantalla 5) | Lista de sesiones previas en LocalStorage | Iniciar nueva charla, ver opciones futuras | **CONFIG** (al iniciar una nueva sesión) |

---

## 3. Modelo de Persistencia Local

El almacenamiento se realiza en el LocalStorage bajo la clave `pon_el_tema_history`.
- **Estructura almacenada**:
  ```json
  [
    {
      "id": "e4b9-4467-8fa2",
      "date": "2026-06-22 08:30",
      "voiceConfig": { "gender": "female", "lang": "es-ES" },
      "topic": "Práctica de cocina en italiano",
      "summary": "Conversación sobre ingredientes para pasta carbonara. Puntos clave: uso de guanciale en lugar de panceta, yema de huevo sin crema.",
      "messages": [...]
    }
  ]
  ```
