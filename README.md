# Diario Pediátrico - Frontend

## Instalación

1. Instala las dependencias:

```bash
npm install
```

2. Si necesitas cambiar la URL del backend, edita `src/config/api.js`:

```javascript
export const API_BASE_URL = 'http://localhost:3000/v1'
```

## Configuración

Todo lo relacionado con la API está en `src/config/api.js`. Se puede modificar la URL base según tu entorno.

## Como Ejecutar

### Desarrollo

Arranca el servidor de desarrollo:

```bash
npm run dev
```

La app estará en `http://localhost:5173`

### Producción

Para compilar:

```bash
npm run build
```
