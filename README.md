#  Lavandería "Grecia" - Sistema de Gestión Completo

![Lavandería Grecia](favicon.png)

Sistema web moderno y funcional para gestionar cotizaciones, seguimiento de pedidos y administración de órdenes en una lavandería profesional. Completamente responsivo y optimizado para dispositivos móviles.

##  Características Principales

- ** Cotización Online**: Clientes solicitan servicios con descripción detallada
- ** Seguimiento de Pedidos**: Consulta el estado en tiempo real con ID único
- ** Panel Administrativo**: Gestión completa de pedidos con cambios de estado
- ** Chat Interactivo**: Bot asistente con menú de opciones contextuales
- ** WhatsApp Integration**: Notificaciones automáticas al cliente
- ** Login Seguro**: Acceso restringido al panel administrativo
- ** Diseño Responsive**: Funciona perfectamente en móvil, tablet y desktop
- ** Interfaz Moderna**: Diseño profesional con emojis y colores atractivos

##  Tecnologías

- **HTML5** - Estructura semántica y accesible
- **CSS3** - Diseño responsivo con variables CSS y media queries
- **JavaScript Vanilla** - Lógica sin dependencias externas (0 librerías)

##  Servicios Disponibles

| Servicio | Descripción |
|----------|-------------|
|  Lavado | Lavado profundo y profesional de ropa |
|  Secado | Secado rápido y cuidadoso |
|  Planchado | Planchado profesional de prendas |
|  Costuras | Reparaciones, ajustes y confecciones |

##  Cómo Usar

### 1. Clonar el Repositorio
\\\ash
git clone https://github.com/bhernandezba/lavanderia-grecia.git
cd lavanderia-grecia
\\\

### 2. Iniciar Servidor Local
Elige una opción:

**Opción A - Live Server (VS Code)**
- Instala la extensión [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
- Click derecho en \index.html\  "Open with Live Server"

**Opción B - Python 3**
\\\powershell
python -m http.server 8000
\\\

**Opción C - Node.js**
\\\powershell
npx http-server
\\\

### 3. Abrir en Navegador
\\\
http://localhost:8000
\\\

##  Guía de Uso

### Para Clientes 

1. **Cotización**
   - Completa el formulario con nombre, contacto y descripción
   - Selecciona el servicio deseado
   - Recibe un ID de pedido único (ej: P1, P2)

2. **Seguimiento**
   - Ingresa tu ID de pedido en "Seguimiento de Pedido"
   - Consulta el estado actual de tu orden
   - Estados posibles: En recepción, Lavando, Listo para entrega, Entregado

3. **Chat Bot**
   - Click en  para abrir el chat
   - Selecciona una opción (1-5): Servicios, Precios, Estado, Horarios, Contacto
   - Escribe "menu" para volver al menú principal

### Para Administrador 

**Credenciales:** Usuario: admin | Contraseña: 1234

**Funcionalidades:**
- Ver tabla completa de todos los pedidos
- Cambiar estado: Lavando  Listo  Entregado
- Enviar notificaciones automáticas por WhatsApp
- Guardar pedidos en memoria (durante la sesión)

##  Información de Contacto

 **Ubicación:** Av. Grecia 3109, 7780092 Ñuñoa, Región Metropolitana
 **WhatsApp:** +56 9 3316 9831
 **Email:** info@lavanderiagrecia.com
 **Horarios:** Lunes-Viernes 8:00 AM - 6:00 PM | Sábado 9:00 AM - 4:00 PM

##  Responsividad

 Móvil Pequeño (320-480px) |  Móvil (481-768px) |  Tablet (769-1024px) |  Desktop (1025px+)

##  Estructura

\\\
 index.html
 index.css
 code.js
 favicon.png
 README.md
\\\

##  Seguridad

-  Escape de HTML para prevenir XSS
-  Validación de campos en formularios
-  Login básico en memoria

##  Mejoras Futuras

- [ ] Integración WhatsApp API oficial
- [ ] Base de datos (Firebase, MongoDB)
- [ ] Autenticación JWT
- [ ] Dashboard con gráficos
- [ ] Sistema de pago online
- [ ] Notificaciones por email
- [ ] Historial de clientes
- [ ] Reportes mensuales

##  Licencia

Este proyecto es de uso libre bajo licencia MIT.

---

**Versión:** 1.0 Final
**Última actualización:** Diciembre 7, 2025
**Estado:**  Producción

*Desarrollado con  para Lavandería Grecia*
