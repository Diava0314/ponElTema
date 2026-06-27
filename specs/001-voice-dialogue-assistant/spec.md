# Feature Specification: voice-dialogue-assistant

**Feature Branch**: `001-voice-dialogue-assistant`

**Created**: 2026-06-22

**Status**: Draft

**Input**: User description: "Desarrollar la aplicación \"!! Pon el tema !!\", una plataforma de diálogo interactivo con un agente de IA por voz optimizado para la conversación, el aprendizaje general y la práctica de idiomas."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Voice Dialogue Configuration and Interaction (Priority: P1)

El usuario inicia la aplicación, visualiza la pantalla de bienvenida y configura el tipo de voz de su preferencia (Masculina o Femenina). Posteriormente accede a la pantalla de diálogo donde la IA inicia la conversación preguntando por el tema de interés. El usuario responde hablando y la IA responde de vuelta mediante texto y voz.

**Why this priority**: Es la funcionalidad central del sistema. Sin la capacidad de configurar la voz e iniciar un diálogo básico por voz, la aplicación carece de su valor principal.

**Independent Test**: Se puede probar abriendo la aplicación, seleccionando un tipo de voz y manteniendo una conversación básica de 2 turnos con la IA usando el micrófono, verificando la salida de audio y texto.

**Acceptance Scenarios**:

1. **Given** el usuario abre la aplicación, **When** carga la pantalla de bienvenida, **Then** visualiza de forma limpia y destacada el nombre "!! Pon el tema !!" y un botón de inicio.
2. **Given** el usuario inicia la configuración, **When** se le presentan las opciones de voz, **Then** puede elegir entre "Voz Femenina" o "Voz Masculina" y avanzar.
3. **Given** el usuario llega a la pantalla de diálogo, **When** la pantalla se activa, **Then** el asistente toma la iniciativa reproduciendo en voz y mostrando en texto la pregunta "¿Cuál es el tema para dialogar?".
4. **Given** el asistente está escuchando, **When** el usuario propone un tema con su voz, **Then** el sistema procesa el tema y responde coherentemente de forma hablada y escrita.

---

### User Story 2 - Multilingual Support and Audio Control (Priority: P2)

Durante la charla, el usuario decide practicar inglés. Al cambiar de idioma en su habla, la IA lo detecta de manera autónoma y continúa la conversación en inglés. Adicionalmente, el usuario requiere pausar la escucha del micrófono temporalmente o finalizar la sesión en cualquier momento mediante botones dedicados.

**Why this priority**: El soporte multilingüe automático es clave para el propósito de aprendizaje de idiomas, y los controles de audio/cierre garantizan una experiencia de usuario cómoda y controlada.

**Independent Test**: En medio de una conversación en español, se le habla en inglés a la IA y se verifica que su respuesta siguiente sea en inglés. Se presiona el botón de mute para confirmar que no se capture audio, y el botón de finalizar para terminar la sesión.

**Acceptance Scenarios**:

1. **Given** una conversación activa en español, **When** el usuario formula una frase o tema en inglés, **Then** el asistente responde en inglés y mantiene el flujo en este idioma.
2. **Given** la pantalla de diálogo activa, **When** el usuario presiona el botón de silenciar, **Then** el sistema detiene la escucha del micrófono y cambia el estado visual del botón.
3. **Given** el micrófono silenciado, **When** el usuario vuelve a presionar el botón de silenciar, **Then** el sistema reactiva la escucha del micrófono.
4. **Given** la pantalla de diálogo activa, **When** el usuario presiona el botón de finalizar charla, **Then** la conversación de voz se da por terminada de inmediato y se navega a la pantalla de resumen.

---

### User Story 3 - Session Summary and Conversation History (Priority: P3)

Una vez finalizada la charla, el usuario revisa el resumen generado por el sistema que detalla el tema hablado y los puntos clave aprendidos o discutidos. Luego, el usuario puede acceder a una vista de historial para recordar conversaciones previas y ver accesos a futuras características del sistema.

**Why this priority**: La persistencia de la información y la posibilidad de repasar lo conversado consolida el valor educativo y de aprendizaje de la aplicación.

**Independent Test**: Se finaliza una conversación, se valida que la pantalla de resumen muestre el tema y los puntos clave correctos, y se navega a la pantalla de historial para confirmar que la sesión se ha registrado correctamente con la fecha correspondiente.

**Acceptance Scenarios**:

1. **Given** que la sesión ha sido finalizada, **When** se muestra la pantalla de resumen, **Then** el usuario ve de forma clara el tema principal de la conversación y un listado sintetizado con los puntos clave conversados.
2. **Given** la pantalla de resumen, **When** el usuario presiona continuar, **Then** navega a la pantalla de historial y menú.
3. **Given** la pantalla de historial y menú, **When** se visualiza la lista, **Then** se muestran los registros de las conversaciones pasadas indicando el tema y la fecha.
4. **Given** la pantalla de historial y menú, **When** se explora la interfaz, **Then** se observan accesos a funcionalidades adicionales etiquetadas en fase de desarrollo.

---

### Edge Cases

- **Denegación de permisos de micrófono**: Si el usuario deniega los permisos de acceso al micrófono en el navegador, el sistema debe mostrar un mensaje amigable indicando que se requiere el permiso para la experiencia por voz y ofrecer un fallback de entrada por texto en la pantalla de diálogo.
- **Interrupción de la conexión**: Si la conexión a internet se pierde a mitad del diálogo, la aplicación debe alertar al usuario y retener el estado de la conversación para reintentar o permitir finalizar con el resumen de lo acumulado.
- **Silencio prolongado o ruido ambiental**: Si el usuario no responde tras la pregunta de la IA o hay ruido de fondo continuo, la IA debe dar un aviso sutil visual o sonoro tras 10 segundos indicando que sigue esperando, sin bloquear la pantalla de forma permanente.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema debe presentar una pantalla de bienvenida que muestre de forma clara y destacada el título de la aplicación "!! Pon el tema !!".
- **FR-002**: El sistema debe proveer una pantalla de configuración donde el usuario elija la voz del asistente entre "Voz Femenina" y "Voz Masculina".
- **FR-003**: Al iniciar el diálogo, el asistente de IA debe tomar la iniciativa reproduciendo por voz y mostrando en texto la pregunta: "¿Cuál es el tema para dialogar?".
- **FR-004**: El sistema debe capturar el audio del usuario, procesar el habla y generar respuestas contextuales en texto y voz acordes al tema propuesto.
- **FR-005**: El sistema debe admitir conversación multilingüe, detectando automáticamente si la entrada es en inglés para responder en inglés, y permitiendo volver a español del mismo modo.
- **FR-006**: La pantalla de diálogo debe poseer un botón de fácil acceso para silenciar/activar el micrófono de manera inmediata.
- **FR-007**: La pantalla de diálogo debe poseer un botón para finalizar la conversación que detenga toda comunicación de voz activa.
- **FR-008**: Al finalizar la conversación, el sistema debe sintetizar un resumen de la charla que incluya el tema principal y al menos 2 a 4 puntos clave discutidos.
- **FR-009**: El sistema debe almacenar localmente (en el navegador del usuario) el registro de las conversaciones finalizadas (tema, fecha, resumen).
- **FR-010**: El sistema debe presentar una pantalla de historial que liste las conversaciones pasadas de manera cronológica inversa.
- **FR-011**: El sistema debe presentar un menú principal con accesos deshabilitados o marcados "en desarrollo" para futuras características de la aplicación.
- **FR-012**: El sistema debe implementar un control de interacción de voz basado en detección automática de actividad de voz (VAD/Manos libres) con un botón de silenciar (Mute) en pantalla para control del usuario.

### Key Entities *(include if feature involves data)*

- **Sesión de Diálogo**: Representa una charla individual sostenida entre el usuario y la IA.
  - *Atributos*: Identificador único, fecha de realización, tipo de voz configurado (femenina/masculina), tema principal, resumen generado (puntos clave), transcripción o historial de mensajes de la sesión.
- **Registro de Historial**: Colección de sesiones guardadas localmente en el dispositivo del usuario.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Los usuarios deben poder completar todo el flujo (Bienvenida -> Configuración -> Conversación de 3 turnos -> Resumen -> Historial) sin experimentar errores de bloqueo de interfaz.
- **SC-002**: La latencia promedio entre la finalización del habla del usuario y el inicio de la respuesta del asistente (texto y audio) debe ser menor a 2.0 segundos bajo condiciones normales de red.
- **SC-003**: El motor de detección multilingüe debe cambiar de idioma correctamente al recibir una frase en inglés con una precisión de al menos el 85% en condiciones de audio nítido.
- **SC-004**: El resumen generado al finalizar la sesión debe estar disponible y renderizado en pantalla en menos de 3 segundos después de presionar el botón de finalizar.
- **SC-005**: El 100% de las sesiones guardadas en el historial local deben persistir tras cerrar y volver a abrir la pestaña del navegador.

## Assumptions

- Se asume que el navegador del usuario soporta las tecnologías web estándar de captura y síntesis de audio (Web Audio API, Speech Synthesis/Recognition APIs nativas o servicios en la nube integrados).
- Se asume que la persistencia local de los datos mediante Web Storage (LocalStorage) o IndexedDB es suficiente y segura para esta etapa del proyecto, omitiendo bases de datos y login en servidor.
- La aplicación se estructurará como una SPA (Single Page Application) fluida, emulando la estética minimalista y los colores pasteles de la referencia estética dada (sesame.com).
- Se asume que el sistema de IA y procesamiento de voz cuenta con conexión a internet para realizar el análisis de temas y la traducción/detección multilingüe fluida.
