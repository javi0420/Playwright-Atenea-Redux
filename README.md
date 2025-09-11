# Playwright Atenea Redux

## 🎯 Descripción
Este proyecto pertenece a un curso que completé como parte de la **certificación en Playwright con TypeScript**.  

El objetivo principal es mostrar cómo aplicar automatización de pruebas con Playwright en combinación con Redux (u otro patrón de gestión de estado), integrando:

- ✅ **Pruebas E2E en la interfaz web**, usando Page Objects para simular flujos de usuario reales.  
- ✅ **Pruebas de API** para validar servicios de backend, preparar datos de prueba, o verificar endpoints.  
- ✅ **Interacción entre API + E2E**, por ejemplo: creación de usuarios vía API, luego uso de esos usuarios para flujos en la web que implican el estado manejado por Redux.  

---

## 📁 Estructura del proyecto
```yaml
api/                  # Tests o módulos relacionados con llamadas a API (endpoints propios/back-end)
data/                 # Fixtures / datos de prueba reutilizables
pages/                # Page Objects para abstraer lógica UI
tests/                # Pruebas automatizadas, tanto E2E como API
utils/                # Funciones utilitarias / helpers comunes
playwright.config.ts  # Configuración global de Playwright
package.json          # Dependencias y scripts
.env                  # Variables de entorno si aplican (URLs, tokens, etc.)
.gitignore            # Archivos o carpetas excluidas del control de versiones
```
---
## 🛠️ Tecnologías utilizadas
- Playwright: Framework de automatización de pruebas
- TypeScript: Tipado estático para mayor robustez
- Node.js / npm: Gestión de dependencias y ejecución de scripts
- Redux (o gestión de estado): Patrón para manejar estado de aplicación (simulada en pruebas / app bajo prueba)
- Playwright Test API: para realizar llamadas HTTP directas, configurar pruebas API y preparar datos

## 🚀 Instalación y ejecución
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/javi0420/Playwright-Atenea-Redux.git
   cd Playwright-Atenea-Redux

3. Instalar dependencias:
   ```bash
   npm install

5. Configurar variables de entorno:
   ```bash
   Copiar `.env.example` a `.env` y ajustar valores necesarios (URLs de API, tokens, etc.)

7. Instalar navegadores de Playwright:
   ```bash
   npx playwright install

9. Ejecutar pruebas:
    ```bash
   npx playwright test

11. Opciones útiles:
    ```bash
    npx playwright test --headed     # Ejecutar pruebas con la interfaz visible
    npx playwright test --ui         # Usar la interfaz gráfica de Playwright Test
    npx playwright test api          # Ejecutar sólo las pruebas de API (si están separadas por tag o carpeta)

## 📌 Aprendizajes clave
- Cómo estructurar pruebas que combinan E2E + API para mayor cobertura
- Aplicación del patrón Page Objects para separar lógica UI de test
- Uso de fixtures/datos externos para preparar escenarios reales
- Validar la integración entre frontend (flujos web) y backend (API)
- Manejo de estado: entender cómo las interacciones UI afectan al estado (Redux u otro)
- Buenas prácticas en organización, reutilización de código y mantenimiento de tests
- Generación de reportes, capturas o trazas al fallar pruebas para facilitar debugging

## 🎓 Certificación
Proyecto desarrollado como parte del curso para obtener la certificación
en Playwright con TypeScript. Fue una oportunidad para afianzar conocimientos
en automatización, integración API-UI y manejo del estado de aplicación.

## 📣 Nota personal
Este repositorio representa mi evolución como QA Automation Engineer. 
Codifiqué flujos reales, construí pruebas integradas E2E + API y trabajé con
conceptos de estado persistente (Redux u otro) para simular apps modernas. 
Estoy orgulloso del resultado y dispuesto a seguir mejorando con nuevos retos.
