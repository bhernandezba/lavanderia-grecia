# 🧺 Lavandería "Grecia" - Sistema de Gestión

Sistema web completo para gestionar cotizaciones, seguimiento de pedidos y administración de órdenes en una lavandería.

## ✨ Características

- **Cotización Online**: Clientes solicitan servicios con descripción y contacto.
- **Seguimiento de Pedidos**: Consulta el estado en tiempo real con ID de pedido.
- **Panel Administrativo**: Gestiona pedidos, cambia estados y notifica por WhatsApp.
- **Chat Widget**: Asistente automático para consultas frecuentes.
- **Login Seguro**: Acceso restringido al panel administrativo.
- **Diseño Responsivo**: Interfaz moderna y adaptable a móviles.

## 🛠️ Tecnologías

- **HTML5** - Estructura semántica
- **CSS3** - Diseño responsivo con variables CSS
- **JavaScript Vanilla** - Lógica sin dependencias externas

## 📋 Servicios Disponibles

- Lavado
- Secado
- Planchado
- Costuras

## 🚀 Cómo Usar

1. **Abre el proyecto:**
   ```bash
   git clone https://github.com/TU_USUARIO/projecto.git
   cd projecto
   ```

2. **Inicia un servidor local** (recomendado):
   - Opción A: Usa [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) en VS Code
   - Opción B: `python -m http.server 8000` (Python 3)
   - Opción C: `npx http-server` (Node.js)

3. **Abre en el navegador:**
   ```
   http://localhost:8000
   ```

## 📝 Funcionalidades Detalladas

### 👤 Cliente
- Completa formulario de cotización
- Recibe ID de pedido único
- Consulta estado en cualquier momento
- Interactúa con chat automático

### 🔐 Administrador
- **Login:** usuario: `admin` | contraseña: `1234`
- Ver tabla completa de pedidos
- Cambiar estados: Lavando → Listo → Entregado
- Envía notificaciones automáticas por WhatsApp
- Acceso desde panel fijo en pantalla

### 💬 Chat Widget
- Responde automáticamente preguntas sobre precios y estado
- Flotante en esquina inferior derecha
- Minimizable y maximizable

## 🔐 Seguridad

- Escape de HTML para prevenir inyecciones XSS
- Validación básica de campos
- Login en memoria (considera base de datos para producción)

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints automáticos
- Interfaz táctil optimizada

## 📂 Estructura del Proyecto

```
projecto/
├── index.html       # Estructura HTML principal
├── index.css        # Estilos (variables CSS, componentes)
├── code.js          # Lógica de aplicación
└── README.md        # Este archivo
```

## 🎨 Colores y Tema

- **Primario:** #15355f (Azul oscuro)
- **Secundario:** #153563
- **Fondo:** #f4f7fb (Gris claro)
- **Cards:** #ffffff (Blanco)
- **Texto:** #2c2c2c (Gris oscuro)

## 🔮 Mejoras Futuras

- [ ] Integración con WhatsApp API oficial
- [ ] Base de datos (Firebase, MongoDB)
- [ ] Autenticación segura (JWT)
- [ ] Dashboard con gráficos de ingresos
- [ ] Sistema de pago online
- [ ] Notificaciones por email
- [ ] Historial de clientes
- [ ] Reportes mensales

## 📞 Contacto

Para soporte o sugerencias, contacta a través del chat integrado o por WhatsApp.

## 📄 Licencia

Este proyecto es de uso libre. Siéntete libre de modificarlo según tus necesidades.

---

**Desarrollado con ❤️ para Lavandería Grecia**