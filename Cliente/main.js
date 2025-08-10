// Ajusta la URL a tu backend (puerto/ruta reales)
const API_BASE = "http://localhost:3000"; 
const EMP_ENDPOINT = `${API_BASE}/empleado`; // o /api/empleados si así lo definiste

const MOV_ENDPOINT = `${API_BASE}/movimiento`;
const PAGOS_ENDPOINT = `${API_BASE}/pagos-mensuales`;

const $formPagos = document.getElementById("form-pagos");
const $listaPagos = document.getElementById("lista-pagos");

async function consultarPagosMensuales(mes, anio) {
  try {
    const res = await fetch(`${PAGOS_ENDPOINT}?mes=${mes}&anio=${anio}`);
    if (!res.ok) throw new Error("Error consultando pagos");
    const pagos = await res.json();
    return pagos;
  } catch (e) {
    alert("No se pudo consultar pagos mensuales");
    return [];
  }
}

$formPagos.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const mes = document.getElementById("mes").value;
  const anio = document.getElementById("anio").value;
  $listaPagos.innerHTML = "Consultando...";
  const pagos = await consultarPagosMensuales(mes, anio);
  if (!pagos.length) {
    $listaPagos.innerHTML = "No hay datos para ese mes.";
    return;
  }
  $listaPagos.innerHTML = pagos.map(p => `
    <div class="pago-item">
      <b>${p.nombre}</b> (${p.role})<br>
      Entregas: ${p.entregas} | Sueldo base: $${p.sueldoBase} | Bono: $${p.bono} | Pago entregas: $${p.pagoEntregas}<br>
      Subtotal: $${p.subtotal} | ISR: $${p.isr.toFixed(2)} | Vales: $${p.vales.toFixed(2)}<br>
      <b>Total mensual: $${p.total}</b>
    </div>
  `).join("");
});

async function crearMovimiento(fecha, empleadoId, tipo, cantidad) {
  try {
    const res = await fetch(MOV_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ fecha, empleadoId, tipo, cantidad })
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error || `Error HTTP ${res.status}`);
    }
    const data = await res.json();
    return data;
  } catch (e) {
    console.error("No se pudo crear el movimiento:", e);
    alert("Error creando movimiento: " + e.message);
  }
}
const $movForm = document.getElementById("form-mov");
const $movFormBox = document.querySelector(".mov-form-box");
const $nuevoMov = document.querySelector(".nuevo-mov-btn");
const $cancelarMov = document.querySelector(".cancelar-mov-btn");

$movForm.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const fd = new FormData($movForm);
  const fecha = fd.get("fecha");
  const empleadoId = fd.get("empleadoId");
  const tipo = fd.get("tipo");
  const cantidad = fd.get("cantidad");

  await crearMovimiento(fecha, empleadoId, tipo, cantidad);
  $movForm.reset();
  $movFormBox.classList.add("oculto");
});

$nuevoMov.addEventListener("click", () => {
  $movFormBox.classList.toggle("oculto");
  $movForm.reset();
});

$cancelarMov.addEventListener("click", () => {
  $movForm.reset();
  $movFormBox.classList.add("oculto");
});

async function crearEmpleado(nombre, numero, role) {
  try {
    const res = await fetch(EMP_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ nombre, numero, role })
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err?.error || `Error HTTP ${res.status}`);
    }

    const data = await res.json(); // { id, nombre, numero, role }
    return data;
  } catch (e) {
    console.error("No se pudo crear el empleado:", e);
    alert("Error creando empleado: " + e.message);
  }
}



const $form = document.getElementById("form-emp");
const $formBox = document.querySelector(".form-box");
const $nuevo = document.querySelector(".nuevo-btn");
const $cancelar = document.querySelector(".cancelar-btn");



$form.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const fd = new FormData($form);
  const nombre = fd.get("nombre");
  const numero = fd.get("numero");
  const role = fd.get("role");

  await crearEmpleado(nombre, numero, role);
  $form.reset();
  $formBox.classList.add("oculto");
});


$nuevo.addEventListener("click", () => {
  $formBox.classList.toggle("oculto");
  $form.reset();
});

$cancelar.addEventListener("click", () => {
  $form.reset();
  $formBox.classList.add("oculto");
});
