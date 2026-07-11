# Backend

Backend simple para consultar detalles de juegos desde Steam mediante un endpoint protegido por API key y cifrado AES-GCM.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación

1. Instala las dependencias:

   ```bash
   npm install
   ```

2. Crea un archivo `.env` con las variables necesarias:

   ```env
   PORT=3000
   MASTER_KEY_HEX=tu_clave_hex_de_32_bytes
   API_KEY=tu_api_key
   ```

> En Windows PowerShell, si `npm` falla por políticas de ejecución, puedes usar:
>
> ```powershell
> Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
> ```

## Ejecutar el servidor

```bash
npm start
```

El servidor quedará disponible en:

```text
http://localhost:3000
```

## Probar el cliente

```bash
npm run client
```

## Probar el endpoint manualmente

Si estás en Windows PowerShell, usa `curl.exe`:

```powershell
curl.exe -X POST "http://localhost:3000/gateway/game-details" `
  -H "Content-Type: application/json" `
  -H "x-api-key: TU_API_KEY" `
  -d "{\"appId\":3419430}"
```

La respuesta volverá cifrada en el formato:

```json
{
  "iv": "...",
  "ciphertext": "...",
  "authTag": "..."
}
```

## Logs de peticiones

Cada solicitud al endpoint deja un registro en:

```text
logs/requests.log
```

Ese archivo incluye información útil como:

- appId recibido
- nombre del juego
- precio
- fecha de lanzamiento
- desarrolladores
- géneros

Sin exponer el contenido cifrado de la respuesta.
