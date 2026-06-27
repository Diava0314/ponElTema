# API Contracts: voice-dialogue-assistant

**Feature**: voice-dialogue-assistant | **Date**: 2026-06-22

Este documento especifica el contrato de interfaz para los endpoints de la API interna de Next.js utilizados por la aplicación "!! Pon el tema !!".

---

## 1. POST `/api/chat`

Envía el historial de la conversación para obtener la siguiente respuesta del asistente de IA.

### Solicitud (Request)
- **Método**: `POST`
- **Cabeceras**: `Content-Type: application/json`
- **Cuerpo (JSON)**:
  ```json
  {
    "messages": [
      {
        "role": "user",
        "text": "Quiero hablar sobre los viajes espaciales"
      }
    ],
    "language": "es"
  }
  ```

### Respuesta Exitosa (Response - `200 OK`)
- **Cuerpo (JSON)**:
  ```json
  {
    "reply": "¡Qué gran tema! Los viajes espaciales son fascinantes. ¿Te interesa más la exploración de Marte, la historia de las misiones Apolo o el turismo espacial?",
    "detectedLanguage": "es"
  }
  ```
  *Nota*: Si el usuario habla en inglés, la respuesta devolverá `"detectedLanguage": "en"` y el texto en inglés correspondientemente.

### Respuesta de Error (`400 Bad Request` / `500 Internal Server Error`)
- **Cuerpo (JSON)**:
  ```json
  {
    "error": "Mensaje de error descriptivo"
  }
  ```

---

## 2. POST `/api/chat/summary`

Envía la transcripción completa de la conversación para que la IA genere el tema principal y el resumen de puntos clave una vez finalizada la charla.

### Solicitud (Request)
- **Método**: `POST`
- **Cabeceras**: `Content-Type: application/json`
- **Cuerpo (JSON)**:
  ```json
  {
    "messages": [
      {
        "role": "assistant",
        "text": "¿Cuál es el tema para dialogar?"
      },
      {
        "role": "user",
        "text": "Quiero hablar sobre los viajes espaciales"
      },
      {
        "role": "assistant",
        "text": "¡Qué gran tema! ¿Te interesa la exploración de Marte?"
      },
      {
        "role": "user",
        "text": "Sí, sobre todo cómo planean cultivar plantas en Marte"
      }
    ]
  }
  ```

### Respuesta Exitosa (Response - `200 OK`)
- **Cuerpo (JSON)**:
  ```json
  {
    "topic": "Cultivos agrícolas en Marte",
    "summary": "Conversación sobre los desafíos y planes para cultivar plantas en el suelo marciano. Puntos clave: uso de invernaderos presurizados, filtración de percloratos del suelo, y el rol del agua reciclada."
  }
  ```

### Respuesta de Error (`500 Internal Server Error`)
- **Cuerpo (JSON)**:
  ```json
  {
    "error": "Error al generar el resumen de la conversación"
  }
  ```
