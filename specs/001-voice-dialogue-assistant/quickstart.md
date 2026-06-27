# Quickstart Validation Guide: voice-dialogue-assistant

**Feature**: voice-dialogue-assistant | **Date**: 2026-06-22

Esta guía contiene los pasos detallados para ejecutar y validar la aplicación "!! Pon el tema !!" de extremo a extremo, asegurando que cumple con los requerimientos funcionales descritos en la especificación.

## 1. Prerrequisitos y Configuración

- **Node.js**: Versión 18.x o superior instalada.
- **Navegador**: Google Chrome, Microsoft Edge o Apple Safari (necesario para el correcto funcionamiento de `SpeechRecognition` y `SpeechSynthesis`).
- **Dispositivo**: Micrófono y altavoces/auriculares habilitados y funcionales.

### Instalación de Dependencias
Ejecute en la raíz del proyecto para instalar los paquetes necesarios:
```bash
npm install
```

### Ejecutar Servidor de Desarrollo
Inicie el servidor local:
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:3000`.

---

## 2. Escenario de Validación Manual de Extremo a Extremo

Siga estos pasos en el navegador para validar el flujo completo de la aplicación:

### Paso 1: Pantalla de Bienvenida (Pantalla 1)
1. Abra `http://localhost:3000`.
2. **Validación**:
   - Debe visualizarse de forma limpia y destacada el título de la aplicación **"!! Pon el tema !!"** con una estética de colores pasteles y bordes redondeados.
   - Debe haber un botón para iniciar.
3. Presione el botón **Comenzar** o **Iniciar**.

### Paso 2: Configuración de Voz (Pantalla 2)
1. Se despliega la pantalla de selección de voz.
2. **Validación**:
   - Se muestran dos botones o tarjetas con bordes redondeados y sombra suave: "Voz Femenina" y "Voz Masculina".
3. Seleccione una de las voces (ej. **Voz Femenina**).

### Paso 3: Diálogo Interactivo y Controles (Pantalla 3)
1. Al seleccionar la voz, el navegador solicitará permiso para acceder al micrófono. **Conceda el permiso**.
2. **Validación**:
   - La aplicación reproduce por los altavoces: *"¿Cuál es el tema para dialogar?"* y simultáneamente muestra este texto en la pantalla.
   - Se muestra un indicador animado que refleja que el micrófono está activo y escuchando.
3. Hable al micrófono indicando un tema (ej: *"Quiero hablar sobre recetas de cocina"*).
4. **Validación**:
   - El sistema procesa la voz, muestra su transcripción en pantalla y la IA responde coherentemente por texto y voz.
5. Presione el botón **Mute** (Silenciar).
   - **Validación**: El indicador de voz cambia a estado silenciado y la aplicación deja de procesar el habla externa.
6. Presione **Mute** nuevamente para desmutear.
7. Hable en inglés (ej: *"Let's talk about travel"*).
   - **Validación**: El sistema detecta el idioma automáticamente, cambia su respuesta a inglés y la voz que se reproduce es una voz en inglés.
8. Presione el botón **Finalizar Charla**.

### Paso 4: Resumen de la Conversación (Pantalla 4)
1. **Validación**:
   - Se muestra el tema identificado en la conversación (ej: *"Recetas de cocina"* o *"Travel"*).
   - Se visualizan de 2 a 4 puntos clave generados de manera sintética sobre lo discutido.
2. Presione el botón **Continuar** o **Ver Historial**.

### Paso 5: Historial y Menú (Pantalla 5)
1. **Validación**:
   - Se visualiza la lista de conversaciones anteriores con el tema, la fecha e indicador del idioma.
   - Se aprecian botones o accesos marcados como "En desarrollo" o deshabilitados correspondientes al menú secundario.
2. Recargue el navegador (`F5`).
   - **Validación**: La conversación terminada debe seguir listada en el historial (demostrando persistencia local).
