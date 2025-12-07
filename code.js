let pedidos = [];
let cotCounter = 1;

document.addEventListener("DOMContentLoaded", () => {
    // Element references (may be null if element not present)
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
    const adminUser = document.getElementById("adminUser");
    const adminPass = document.getElementById("adminPass");
    const chatToggle = document.getElementById("chatToggle");
    const chatBox = document.getElementById("chatBox");
    const chatLog = document.getElementById("chatLog");
    const chatInput = document.getElementById("chatInput");
    const chatSend = document.getElementById("chatSend");

    // Small helper to avoid HTML injection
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
                servicio: clienteServicio ? clienteServicio.value.trim() : "",
                descripcion: clienteDescripcion ? clienteDescripcion.value.trim() : "",
                estado: "En recepción"
            };

            pedidos.push(pedido);

            if (cotStatus) cotStatus.textContent = "Cotización enviada. Su ID es: " + pedido.id;

            actualizarTabla();
            cotForm.reset();
        });
    }

    // ---------- SEGUIMIENTO ----------
    function buscarPedido() {
        const id = seguimientoID ? seguimientoID.value.trim() : "";
        const p = pedidos.find(x => x.id === id);

        if (!resultadoSeguimiento) return;

        if (!p) {
            resultadoSeguimiento.textContent = "Pedido no encontrado";
            return;
        }

        resultadoSeguimiento.textContent =
            `Cliente: ${p.nombre} | Servicio: ${p.servicio} | Estado: ${p.estado}`;
    }
    // expose for inline use if needed
    window.buscarPedido = buscarPedido;

    // ---------- PANEL ADMIN ----------
    function actualizarTabla() {
        if (!tablaPedidos) return;
        let html = "";

        pedidos.forEach(p => {
            html += `
                <tr>
                    <td>${escapeHtml(p.id)}</td>
                    <td>${escapeHtml(p.nombre)}</td>
                    <td>${escapeHtml(p.servicio)}</td>
                    <td>${escapeHtml(p.estado)}</td>
                    <td>
                        <button data-id="${escapeHtml(p.id)}" data-action="lavando">Lavando</button>
                        <button data-id="${escapeHtml(p.id)}" data-action="listo">Listo</button>
                        <button data-id="${escapeHtml(p.id)}" data-action="entregado">Entregado</button>
                    </td>
                </tr>
            `;
        });

        tablaPedidos.innerHTML = html;

        // Delegated event listeners for buttons in the table
        tablaPedidos.querySelectorAll("button[data-id]").forEach(btn => {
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
        if (p) p.estado = estadoNuevo;
        actualizarTabla();
    }
    window.cambiarEstado = cambiarEstado;

    function finalizarPedido(id) {
        const p = pedidos.find(x => x.id === id);
        if (!p) return;

        p.estado = "Entregado";

        // WhatsApp message
        const msg = `Hola ${p.nombre}, su pedido ${p.id} ya está ENTREGADO. ¡Gracias!`;
        const telefono = p.contacto ? p.contacto.replace(/\D/g, "") : "";
        const link = `https://wa.me/${telefono}?text=${encodeURIComponent(msg)}`;

        try {
            window.open(link, "_blank");
        } catch (e) {
            console.error("No se pudo abrir WhatsApp:", e);
        }

        actualizarTabla();
    }
    window.finalizarPedido = finalizarPedido;

    // ---- ABRIR LOGIN ----
    if (adminBtn && loginPanel) {
        adminBtn.onclick = () => {
            loginPanel.classList.remove("hidden");
        };
    }

    // ---- LOGIN REAL ----
    if (loginBtn && loginPanel && adminPanel) {
        loginBtn.onclick = () => {
            const user = adminUser ? adminUser.value.trim() : "";
            const pass = adminPass ? adminPass.value.trim() : "";

            if (user === "admin" && pass === "1234") {
                // OCULTA LOGIN Y MUESTRA PANEL
                loginPanel.classList.add("hidden");
                adminPanel.classList.remove("hidden");
            } else {
                alert("Usuario o contraseña incorrectos");
            }
        };
    }

    // ---------- CHAT ----------
    if (chatToggle && chatBox) {
        chatToggle.onclick = () => {
            chatBox.style.display = chatBox.style.display === "flex" ? "none" : "flex";
        };
    }

    function enviarChat() {
        const msg = chatInput ? chatInput.value.trim() : "";
        if (!msg) return;

        if (chatLog) {
            chatLog.innerHTML += `<p><b>Tú:</b> ${escapeHtml(msg)}</p>`;
        }

        let respuesta = "Gracias por tu mensaje. ¿En qué puedo ayudarte?";

        const lower = msg.toLowerCase();
        if (lower.includes("precio") || lower.includes("lavado")) {
            respuesta = "Para precios específicos, usa la sección de cotización.";
        } else if (lower.includes("estado")) {
            respuesta = "Puedes revisar el estado en la sección de seguimiento.";
        }

        if (chatLog) {
            chatLog.innerHTML += `<p><b>Bot:</b> ${escapeHtml(respuesta)}</p>`;
            chatLog.scrollTop = chatLog.scrollHeight;
        }

        if (chatInput) chatInput.value = "";
    }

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

    // Initial table render if needed
    actualizarTabla();
});