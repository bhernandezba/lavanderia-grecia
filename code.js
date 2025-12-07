let pedidos = [];
let cotCounter = 1;

// Base de datos de respuestas del chat
const chatResponses = {
    menu: {
        text: "Hola 👋 ¿En qué puedo ayudarte?\n\n1️⃣ Ver servicios\n2️⃣ Precios\n3️⃣ Consultar estado\n4️⃣ Horarios\n5️⃣ Contacto",
        options: ["1", "2", "3", "4", "5"]
    },
    servicios: {
        text: "Nuestros servicios disponibles:\n\n🧺 Lavado - Lavado profundo de ropa\n🌬️ Secado - Secado rápido y cuidadoso\n👔 Planchado - Planchado profesional\n🪡 Costuras - Reparaciones y ajustes\n\n¿Deseas conocer los precios? Escribe: 2",
        options: []
    },
    precios: {
        text: "💰 Nuestros precios:\n\n🧺 Lavado: $5 por kg\n🌬️ Secado: $3 por kg\n👔 Planchado: $2 por prenda\n🪡 Costuras: $10 - $50 según complejidad\n\nPara cotizar tu pedido, usa el formulario de cotización arriba. ¿Algo más?",
        options: []
    },
    estado: {
        text: "📦 Consulta tu pedido:\n\nUsa la sección 'Seguimiento de Pedido' e ingresa tu ID (ej: P1, P2).\n\n¿Necesitas ayuda con algo más?",
        options: []
    },
    horarios: {
        text: "🕐 Horarios de atención:\n\nLunes - Viernes: 8:00 AM - 6:00 PM\nSábado: 9:00 AM - 4:00 PM\nDomingo: CERRADO\n\n¿Algo más en lo que pueda ayudarte?",
        options: []
    },
    contacto: {
        text: "📱 Contacto:\n\nWhatsApp: +56 9 3316 9831\nEmail: info@lavanderiagrecia.com\nUbicación: Av. Grecia 3109, 7780092 Ñuñoa, Región Metropolitana\n\n¿Deseas volver al menú? Escribe: menu",
        options: []
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Element references
    const clienteNombre = document.getElementById("clienteNombre");
    const clienteContacto = document.getElementById("clienteContacto");
    const clienteServicio = document.getElementById("clienteServicio");
    const clienteDescripcion = document.getElementById("clienteDescripcion");
    const cotForm = document.getElementById("cotForm");
    const cotStatus = document.getElementById("cotStatus");
    const tablaPedidos = document.getElementById("tablaPedidos");
    const seguimientoID = document.getElementById("seguimientoID");
    const resultadoSeguimiento = document.getElementById("resultadoSeguimiento");
    const loginPanel = document.getElementById("loginPanel");
    const adminPanel = document.getElementById("adminPanel");
    const adminBtn = document.getElementById("adminBtn");
    const loginBtn = document.getElementById("loginBtn");
    const logoutBtn = document.getElementById("logout");
    const adminUser = document.getElementById("adminUser");
    const adminPass = document.getElementById("adminPass");
    const chatToggle = document.getElementById("chatToggle");
    const chatBox = document.getElementById("chatBox");
    const chatLog = document.getElementById("chatLog");
    const chatInput = document.getElementById("chatInput");

    // Helper para escapar HTML
    function escapeHtml(str = "") {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // ---------- COTIZACIÓN ----------
    if (cotForm) {
        cotForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const pedido = {
                id: "P" + cotCounter++,
                nombre: clienteNombre ? clienteNombre.value.trim() : "",
                contacto: clienteContacto ? clienteContacto.value.trim() : "",
                servicio: clienteServicio ? clienteServicio.value : "",
                descripcion: clienteDescripcion ? clienteDescripcion.value.trim() : "",
                estado: "En recepción",
                fecha: new Date().toLocaleString("es-ES")
            };

            pedidos.push(pedido);

            if (cotStatus) {
                cotStatus.textContent = "✅ Cotización enviada. Su ID es: " + pedido.id;
                cotStatus.style.color = "green";
            }

            actualizarTabla();
            cotForm.reset();

            // Auto-mensaje en chat
            enviarMensajeBot(`¡Hola ${pedido.nombre}! Tu pedido ${pedido.id} ha sido registrado. Puedes consultarlo en cualquier momento.`);
        });
    }

    // ---------- SEGUIMIENTO ----------
    function buscarPedido() {
        const id = seguimientoID ? seguimientoID.value.trim() : "";
        const p = pedidos.find(x => x.id === id);

        if (!resultadoSeguimiento) return;

        if (!p) {
            resultadoSeguimiento.textContent = "❌ Pedido no encontrado";
            resultadoSeguimiento.style.color = "red";
            return;
        }

        resultadoSeguimiento.innerHTML = `
            <strong>📋 Datos del Pedido:</strong><br>
            Cliente: ${escapeHtml(p.nombre)}<br>
            Servicio: ${escapeHtml(p.servicio)}<br>
            Estado: <span style="color:green;font-weight:bold">${escapeHtml(p.estado)}</span><br>
            Fecha: ${escapeHtml(p.fecha)}
        `;
        resultadoSeguimiento.style.color = "inherit";
    }
    window.buscarPedido = buscarPedido;

    // ---------- PANEL ADMIN ----------
    function actualizarTabla() {
        if (!tablaPedidos) return;
        let html = "";

        if (pedidos.length === 0) {
            tablaPedidos.innerHTML = "<tr><td colspan='5' style='text-align:center;padding:20px;'>Sin pedidos aún</td></tr>";
            return;
        }

        pedidos.forEach(p => {
            html += `
                <tr>
                    <td>${escapeHtml(p.id)}</td>
                    <td>${escapeHtml(p.nombre)}</td>
                    <td>${escapeHtml(p.servicio)}</td>
                    <td><span style="padding:5px 10px;background:#fff3cd;border-radius:4px;">${escapeHtml(p.estado)}</span></td>
                    <td>
                        <button class="admin-btn" data-id="${escapeHtml(p.id)}" data-action="lavando">Lavando</button>
                        <button class="admin-btn" data-id="${escapeHtml(p.id)}" data-action="listo">Listo</button>
                        <button class="admin-btn" data-id="${escapeHtml(p.id)}" data-action="entregado">Entregado</button>
                    </td>
                </tr>
            `;
        });

        tablaPedidos.innerHTML = html;

        // Event listeners para botones de tabla
        tablaPedidos.querySelectorAll("button.admin-btn").forEach(btn => {
            btn.onclick = () => {
                const id = btn.getAttribute("data-id");
                const action = btn.getAttribute("data-action");
                if (action === "lavando") cambiarEstado(id, "Lavando");
                else if (action === "listo") cambiarEstado(id, "Listo para entrega");
                else if (action === "entregado") finalizarPedido(id);
            };
        });
    }

    function cambiarEstado(id, estadoNuevo) {
        const p = pedidos.find(x => x.id === id);
        if (p) {
            p.estado = estadoNuevo;
            actualizarTabla();
            enviarMensajeBot(`El pedido ${id} cambió a estado: ${estadoNuevo}`);
        }
    }
    window.cambiarEstado = cambiarEstado;

    function finalizarPedido(id) {
        const p = pedidos.find(x => x.id === id);
        if (!p) return;

        p.estado = "Entregado ✅";

        // Mensaje WhatsApp
        const msg = `Hola ${p.nombre}, 🎉 tu pedido ${p.id} ya está ENTREGADO. ¡Gracias por tu confianza!`;
        const telefono = p.contacto ? p.contacto.replace(/\D/g, "") : "";
        const link = `https://wa.me/${telefono}?text=${encodeURIComponent(msg)}`;

        try {
            window.open(link, "_blank");
        } catch (e) {
            console.error("Error al abrir WhatsApp:", e);
        }

        actualizarTabla();
    }
    window.finalizarPedido = finalizarPedido;

    // ---- ABRIR LOGIN ----
    if (adminBtn && loginPanel) {
        adminBtn.onclick = () => {
            loginPanel.classList.remove("hidden");
            adminPanel.classList.add("hidden");
        };
    }

    // ---- LOGIN ----
    if (loginBtn && loginPanel && adminPanel) {
        loginBtn.onclick = () => {
            const user = adminUser ? adminUser.value.trim() : "";
            const pass = adminPass ? adminPass.value.trim() : "";

            if (user === "admin" && pass === "1234") {
                loginPanel.classList.add("hidden");
                adminPanel.classList.remove("hidden");
                if (adminUser) adminUser.value = "";
                if (adminPass) adminPass.value = "";
            } else {
                alert("❌ Usuario o contraseña incorrectos");
            }
        };
    }

    // ---- LOGOUT ----
    if (logoutBtn) {
        logoutBtn.onclick = () => {
            adminPanel.classList.add("hidden");
            loginPanel.classList.add("hidden");
        };
    }

    // ---------- CHAT MEJORADO ----------
    let chatState = "menu"; // Controla el estado del chat

    function mostrarMenuChat() {
        const resp = chatResponses.menu;
        enviarMensajeBot(resp.text);
        chatState = "menu";
    }

    function procesarRespuestaChat(input) {
        const lower = input.toLowerCase().trim();

        // Opciones del menú principal
        if (chatState === "menu") {
            if (lower === "1") {
                enviarMensajeBot(chatResponses.servicios.text);
                chatState = "servicios";
            } else if (lower === "2") {
                enviarMensajeBot(chatResponses.precios.text);
                chatState = "precios";
            } else if (lower === "3") {
                enviarMensajeBot(chatResponses.estado.text);
                chatState = "estado";
            } else if (lower === "4") {
                enviarMensajeBot(chatResponses.horarios.text);
                chatState = "horarios";
            } else if (lower === "5") {
                enviarMensajeBot(chatResponses.contacto.text);
                chatState = "contacto";
            } else if (lower === "menu") {
                mostrarMenuChat();
            } else {
                enviarMensajeBot("❓ No entendí tu respuesta. Escribe el número de la opción (1-5) o 'menu' para volver al inicio.");
            }
        } else {
            // Desde cualquier otra sección, permitir volver al menú
            if (lower === "menu" || lower === "0") {
                mostrarMenuChat();
            } else if (lower.includes("menu")) {
                enviarMensajeBot("¿Deseas volver al menú? Escribe: menu");
            } else {
                enviarMensajeBot("Para volver al menú, escribe: menu");
            }
        }
    }

    function enviarMensajeBot(mensaje) {
        if (chatLog) {
            const p = document.createElement("p");
            p.innerHTML = `<b>🤖 Bot:</b> ${escapeHtml(mensaje)}`;
            p.style.whiteSpace = "pre-wrap";
            chatLog.appendChild(p);
            chatLog.scrollTop = chatLog.scrollHeight;
        }
    }

    function enviarChat() {
        const msg = chatInput ? chatInput.value.trim() : "";
        if (!msg) return;

        // Mostrar mensaje del usuario
        if (chatLog) {
            const p = document.createElement("p");
            p.innerHTML = `<b>👤 Tú:</b> ${escapeHtml(msg)}`;
            chatLog.appendChild(p);
            chatLog.scrollTop = chatLog.scrollHeight;
        }

        // Procesar respuesta
        procesarRespuestaChat(msg);

        if (chatInput) chatInput.value = "";
    }

    // Toggle del chat
    if (chatToggle && chatBox) {
        chatToggle.onclick = () => {
            if (chatBox.style.display === "flex") {
                chatBox.style.display = "none";
            } else {
                chatBox.style.display = "flex";
                // Mostrar menú inicial si es la primera vez
                if (!chatLog || chatLog.children.length === 0) {
                    mostrarMenuChat();
                }
            }
        };
    }

    // Eventos del chat
    const chatSend = document.getElementById("chatSend");
    if (chatSend) {
        chatSend.addEventListener("click", enviarChat);
    }

    if (chatInput) {
        chatInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                enviarChat();
            }
        });
    }

    // Inicializar tabla
    actualizarTabla();
});