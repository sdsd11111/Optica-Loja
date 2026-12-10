"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { site, waLink } from "@/lib/site";

/* ═══════════════════════════════════════════════════════════════════════════
   DATA STRUCTURES — Adaptadas a Óptica Loja desde la referencia y audios
   ═══════════════════════════════════════════════════════════════════════════ */

export interface LocalOption {
  id: string;
  nombre: string;
  referencia: string;
  horario: string;
  gmapsUrl?: string;
  foto: string;
  proximamente?: boolean;
  /** WhatsApp propio de la sede (si no se define, usa el número principal). */
  whatsapp?: string;
}

export const LOCALES: LocalOption[] = [
  {
    id: "matriz",
    nombre: "10 de Agosto (Matriz)",
    referencia: "Calle 10 de Agosto, entre Olmedo y Juan José Peña (FRENTE A BRASA Y LEÑA)",
    horario: "Lun a Vie 09:00–19:00 · Sáb 09:00–14:00 · Dom Cerrado",
    gmapsUrl: "https://maps.app.goo.gl/auvJga39Z6uuZjGU7",
    foto: "/home/local-matriz-10-agosto.webp",
  },
  {
    id: "24demayo",
    nombre: "Lomas Visión (24 de Mayo)",
    referencia: "José Antonio Eguiguren y 24 de Mayo (JUNTO A PLAZA CRISTÓBAL OJEDA DÁVILA)",
    horario: "Lun a Vie 09:00–19:00 · Sáb 09:00–14:00 · Dom Cerrado",
    gmapsUrl: "https://maps.app.goo.gl/13qziwxprYgy7VVr5",
    foto: "/home/local-24-mayo.webp",
    whatsapp: "593987901678",
  },
  {
    id: "proxima_sede",
    nombre: "Nueva Sucursal Centro",
    referencia: "Sector comercial de Loja — Nueva sede en adecuación moderna",
    horario: "Apertura próximamente",
    foto: "/home/local-nueva-sede.webp",
    proximamente: true,
  },
];

export interface ServicioOption {
  id: string;
  titulo: string;
  descripcion: string;
  precio: string;
  duracion?: string;
  atiende?: string;
  nota?: string;
  icono: string;
  esWhatsAppDirecto?: boolean;
}

export const SERVICIOS: ServicioOption[] = [
  {
    id: "examen",
    titulo: "Examen visual completo",
    descripcion: "Evaluación integral de tu visión con equipos computarizados alemanes.",
    precio: "$15",
    duracion: "30 minutos",
    atiende: "Optometrista",
    nota: "Gratis si compras tus lentes",
    icono: "👁️",
  },
  {
    id: "consulta",
    titulo: "Consulta oftalmológica",
    descripcion: "Evaluación médica especializada de tu salud visual con oftalmólogos.",
    precio: "$50",
    duracion: "30 minutos",
    atiende: "Oftalmólogo",
    icono: "🩺",
  },
  {
    id: "asesoria",
    titulo: "Asesoría de armazones y lunas ZEISS",
    descripcion: "Te ayudamos a encontrar el armazón ideal para tu rostro, estilo y catálogo ZEISS.",
    precio: "Gratis",
    duracion: "30 minutos",
    atiende: "Asesora óptica",
    icono: "👓",
  },
  {
    id: "otra",
    titulo: "Otra consulta o Urgencia",
    descripcion: "¿Otro servicio médico o una pregunta urgente? Te atendemos de inmediato por WhatsApp.",
    precio: "Por WhatsApp",
    icono: "💬",
    esWhatsAppDirecto: true,
  },
];

export interface EspecialistaOption {
  id: string;
  nombre: string;
  area: string;
  servicioId: string;
  horario?: string;
}

export const ESPECIALISTAS: EspecialistaOption[] = [
  { id: "fernando", nombre: "Mgtr. Fernando Lomas", area: "Optometría", servicioId: "examen" },
  { id: "rosemary", nombre: "Dra. Rosemary Guamán", area: "Oftalmología", servicioId: "consulta" },
  {
    id: "victor",
    nombre: "Dr. Víctor Lomas",
    area: "Oftalmología",
    servicioId: "consulta",
    horario: "Lun a Vie 16:30–19:00",
  },
];

export const SINTOMAS_LIST = [
  "No veo bien de lejos",
  "No veo bien de cerca (lectura)",
  "Tengo visión borrosa",
  "Dolores de cabeza frecuentes",
  "Ojos rojos o irritados",
  "Fatiga / Cansancio por pantallas",
  "Quiero renovar mi medida",
  "Control preventivo de rutina",
];

export const BUSCA_LIST = [
  "Lentes para uso diario",
  "Para trabajar en computadora",
  "Para lectura / cerca",
  "Lentes de sol / polarizados",
  "Renovar armazón moderno",
  "Lunas antirreflejo Blue Defense / ZEISS",
];

// Obtener fecha actual en zona horaria de Ecuador (America/Guayaquil - UTC-5)
function getAhoraEcuador() {
  const now = new Date();
  const ecuadorStr = now.toLocaleString("en-US", { timeZone: "America/Guayaquil" });
  return new Date(ecuadorStr);
}

// Generar días dinámicos a partir de la fecha real de Ecuador
function getDiasDisponibles() {
  const dias = [];
  const nombresDias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const nombresMeses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  const hoyEc = getAhoraEcuador();
  for (let i = 0; i < 8; i++) {
    const d = new Date(hoyEc);
    d.setDate(hoyEc.getDate() + i);
    const esDomingo = d.getDay() === 0;
    const esHoy = i === 0;
    const diaSemana = nombresDias[d.getDay()];
    const diaNum = d.getDate();
    const mesNom = nombresMeses[d.getMonth()];

    // Formatear ISO YYYY-MM-DD
    const anio = d.getFullYear();
    const mes = String(d.getMonth() + 1).padStart(2, "0");
    const dia = String(d.getDate()).padStart(2, "0");
    const iso = `${anio}-${mes}-${dia}`;

    let label = `${diaSemana} ${diaNum} de ${mesNom}`;
    if (esHoy) label = `Hoy, ${label}`;
    else if (i === 1) label = `Mañana, ${label}`;

    dias.push({
      iso,
      label,
      esDomingo,
      esHoy,
      diaSemanaNum: d.getDay(),
    });
  }
  return dias;
}

const HORARIOS_BASE = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30"
];

// Filtrar horarios que ya hayan pasado hoy en Ecuador (+30 min de margen)
// y aplicar el horario especial del Dr. Víctor Lomas (Lun a Vie, 16:30–19:00).
function getHorariosParaDia(
  isoDia: string,
  diasList: ReturnType<typeof getDiasDisponibles>,
  especialistaId?: string
) {
  const diaObj = diasList.find((d) => d.iso === isoDia);
  if (!diaObj) return HORARIOS_BASE;

  let horarios = HORARIOS_BASE;

  if (diaObj.esHoy) {
    const hoyEc = getAhoraEcuador();
    const minutosActuales = hoyEc.getHours() * 60 + hoyEc.getMinutes() + 20; // 20 min de anticipación
    horarios = horarios.filter((h) => {
      const [hh, mm] = h.split(":").map(Number);
      const minutosHorario = hh * 60 + mm;
      return minutosHorario > minutosActuales;
    });
  }

  if (especialistaId === "victor") {
    // El Dr. Víctor Lomas solo atiende de lunes a viernes, 16:30–19:00.
    if (diaObj.diaSemanaNum === 0 || diaObj.diaSemanaNum === 6) return [];
    horarios = horarios.filter((h) => h >= "16:30" && h < "19:00");
  }

  return horarios;
}

/* ═══════════════════════════════════════════════════════════════════════════
   COMPONENTE PRINCIPAL: CitaRapidaSection
   ═══════════════════════════════════════════════════════════════════════════ */
export function CitaRapidaSection({ modalOnly = false }: { modalOnly?: boolean }) {
  const pathname = usePathname();
  const [modalOpen, setModalOpen] = useState(false);
  const [pasoActual, setPasoActual] = useState<1 | 2 | 3 | 4 | 5>(1);
  const wizardBodyRef = useRef<HTMLDivElement>(null);
  const bookingCardRef = useRef<HTMLDivElement>(null);

  // Estados del Formulario
  const [localId, setLocalId] = useState<string>("matriz");
  const [servicioId, setServicioId] = useState<string>("examen");
  const [especialistaId, setEspecialistaId] = useState<string>("fernando");

  // Paso 3: Datos
  const [paraQuien, setParaQuien] = useState<"mi" | "otro">("mi");
  const [nombres, setNombres] = useState<string>("");
  const [apellidos, setApellidos] = useState<string>("");
  const [nombreReserva, setNombreReserva] = useState<string>("");
  const [whatsapp, setWhatsapp] = useState<string>("");
  const [edad, setEdad] = useState<string>("");
  const [unidadEdad, setUnidadEdad] = useState<"años" | "meses">("años");
  const [sintomas, setSintomas] = useState<string[]>([]);
  const [usaLentes, setUsaLentes] = useState<string>("Sí, de armazón");
  const [buscaArmazon, setBuscaArmazon] = useState<string[]>([]);
  const [cedula, setCedula] = useState<string>("");
  const [ciudad, setCiudad] = useState<string>("Loja");
  const [aceptoPrivacidad, setAceptoPrivacidad] = useState<boolean>(true);

  // Paso 4: Fecha y Hora dinámica para Ecuador
  const dias = getDiasDisponibles();
  const [diaSeleccionado, setDiaSeleccionado] = useState<string>(dias[0].iso);
  const horariosDisponibles = getHorariosParaDia(diaSeleccionado, dias, especialistaId);
  const primerHorario = horariosDisponibles[0] || "";
  const [horaSeleccionada, setHoraSeleccionada] = useState<string>(primerHorario);

  // Al cambiar de día o de especialista, asegurar que la hora siga disponible
  useEffect(() => {
    const validos = getHorariosParaDia(diaSeleccionado, dias, especialistaId);
    if (validos.length === 0) {
      if (horaSeleccionada) setHoraSeleccionada("");
      return;
    }
    if (!validos.includes(horaSeleccionada)) {
      setHoraSeleccionada(validos[0]);
    }
  }, [diaSeleccionado, especialistaId, servicioId]);

  // Error de validación por paso
  const [errorPaso, setErrorPaso] = useState<string>("");

  const localElegido = LOCALES.find((l) => l.id === localId) || LOCALES[0];
  const servicioElegido = SERVICIOS.find((s) => s.id === servicioId) || SERVICIOS[0];
  const especialistaElegido = ESPECIALISTAS.find((e) => e.id === especialistaId);
  const especialistasDelServicio = ESPECIALISTAS.filter((e) => e.servicioId === servicioId);
  const diaObj = dias.find((d) => d.iso === diaSeleccionado) || dias[0];
  const victorFueraDeHorario =
    especialistaId === "victor" && (diaObj.esDomingo || diaObj.diaSemanaNum === 6);

  // Cada sede puede tener su propio WhatsApp; si no, usa el principal.
  const waLinkLocal = (texto: string) =>
    `https://api.whatsapp.com/send?phone=${localElegido.whatsapp || site.whatsapp}&text=${encodeURIComponent(texto)}`;

  // Controlar bloqueo de scroll de fondo
  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  // Cerrar con Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && modalOpen) {
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalOpen]);

  // Abrir wizard desde el Hero ("Agenda aquí") en Paso 1
  useEffect(() => {
    const onOpenWizard = () => {
      if (modalOnly && pathname === "/") return;
      setPasoActual(1);
      setErrorPaso("");
      setModalOpen(true);
    };
    window.addEventListener("optica:open-cita-wizard", onOpenWizard);
    return () => window.removeEventListener("optica:open-cita-wizard", onOpenWizard);
  }, [modalOnly, pathname]);

  // Agendar desde una tarjeta de especialista: preselecciona servicio, sede y
  // especialista, y lleva a la sección "Elige tu sede" (sin volver a elegir).
  useEffect(() => {
    if (modalOnly) return;
    const onAgendarEspecialista = (e: Event) => {
      const detail = (
        e as CustomEvent<{ servicioId?: string; localId?: string; especialistaId?: string }>
      ).detail;
      if (!detail) return;
      if (detail.servicioId) setServicioId(detail.servicioId);
      if (detail.localId) setLocalId(detail.localId);
      if (detail.especialistaId) setEspecialistaId(detail.especialistaId);
      setErrorPaso("");
      setModalOpen(false);
      setPasoActual(1);
      setTimeout(() => {
        document.getElementById("citas")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 20);
    };
    window.addEventListener("optica:agendar-especialista", onAgendarEspecialista);
    return () =>
      window.removeEventListener("optica:agendar-especialista", onAgendarEspecialista);
  }, [modalOnly]);

  // Toggle de síntomas y preferencias
  const toggleSintoma = (item: string) => {
    setSintomas((prev) =>
      prev.includes(item) ? prev.filter((s) => s !== item) : [...prev, item]
    );
  };

  const toggleBusca = (item: string) => {
    setBuscaArmazon((prev) =>
      prev.includes(item) ? prev.filter((b) => b !== item) : [...prev, item]
    );
  };

  const cambiarServicio = (id: string) => {
    setServicioId(id);
    if (id === "examen") setEspecialistaId("fernando");
    else if (id === "consulta") {
      setEspecialistaId("rosemary");
      // La consulta oftalmológica solo se agenda en Lomas Visión.
      setLocalId("24demayo");
    } else setEspecialistaId("");
    setErrorPaso("");
  };

  const elegirServicioPanel = (id: "examen" | "consulta") => {
    setServicioId(id);
    setEspecialistaId(id === "consulta" ? "rosemary" : "fernando");
    if (id === "consulta") setLocalId("24demayo");
    setErrorPaso("");
    bookingCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  /* ─────────────────────────────────────────────────────────────────────────
     VALIDACIÓN ESTRICTA DEFENSIVA: Prohibido saltar de paso si faltan datos
     ───────────────────────────────────────────────────────────────────────── */
  const validarPaso = (n: number): boolean => {
    setErrorPaso("");

    if (n === 1) {
      if (!localId) {
        setErrorPaso("Elige un local disponible para continuar.");
        return false;
      }
      if (localElegido.proximamente) {
        setErrorPaso("Esta nueva sucursal abrirá próximamente. Por favor elige Matriz 10 de Agosto o Sucursal 24 de Mayo para tu atención actual.");
        return false;
      }
      if (servicioId === "consulta" && localId !== "24demayo") {
        setLocalId("24demayo");
        setErrorPaso("La consulta oftalmológica solo está disponible en Lomas Visión (24 de Mayo).");
        return false;
      }
      return true;
    }

    if (n === 2) {
      if (!servicioId) {
        setErrorPaso("Elige un servicio para continuar.");
        return false;
      }
      if (
        (servicioId === "examen" || servicioId === "consulta") &&
        !especialistasDelServicio.some((e) => e.id === especialistaId)
      ) {
        setErrorPaso(
          servicioId === "consulta"
            ? "Elige al oftalmólogo que te atenderá."
            : "El examen visual lo realiza el Mgtr. Fernando Lomas."
        );
        return false;
      }
      return true;
    }

    if (n === 3) {
      if (!nombres.trim()) {
        setErrorPaso("Por favor escribe los nombres del paciente.");
        return false;
      }
      if (!apellidos.trim()) {
        setErrorPaso("Por favor escribe los apellidos del paciente.");
        return false;
      }
      if (paraQuien === "otro" && !nombreReserva.trim()) {
        setErrorPaso("Por favor escribe tu nombre (quien reserva la cita).");
        return false;
      }
      const digitsWhatsapp = whatsapp.replace(/\D/g, "");
      if (digitsWhatsapp.length < 9) {
        setErrorPaso("Ingresa un número de WhatsApp válido (ej. 098 123 4567).");
        return false;
      }
      const numEdad = parseInt(edad, 10);
      if (isNaN(numEdad) || numEdad < 1 || numEdad > (unidadEdad === "meses" ? 11 : 110)) {
        setErrorPaso("Ingresa una edad válida para el paciente.");
        return false;
      }
      if (cedula.trim() && cedula.replace(/\D/g, "").length !== 10) {
        setErrorPaso("La cédula ecuatoriana debe tener 10 dígitos (o puedes dejarla en blanco).");
        return false;
      }
      if (!aceptoPrivacidad) {
        setErrorPaso("Debes aceptar el aviso de privacidad para continuar con tu agendamiento.");
        return false;
      }
      return true;
    }

    if (n === 4) {
      if (victorFueraDeHorario) {
        setErrorPaso(
          "El Dr. Víctor Lomas atiende solo de lunes a viernes, de 16:30 a 19:00. Elige otro día o cambia de especialista."
        );
        return false;
      }
      if (!diaObj.esDomingo && !horaSeleccionada) {
        setErrorPaso("Elige una hora de atención disponible.");
        return false;
      }
      return true;
    }

    return true;
  };

  // Función de avance seguro
  const avanzarPaso = () => {
    if (validarPaso(pasoActual)) {
      if (pasoActual === 2 && servicioElegido.esWhatsAppDirecto) {
        window.open(
          waLinkLocal(
            `Hola Óptica Loja, quisiera realizar una consulta directa sobre sus servicios u optometría. Local de interés: ${localElegido.nombre}.`
          ),
          "_blank"
        );
        setModalOpen(false);
        return;
      }

      if (pasoActual < 5) {
        setPasoActual((prev) => (prev + 1) as any);
        setErrorPaso("");
        // Scroll al inicio del wizard body
        setTimeout(() => {
          wizardBodyRef.current?.scrollTo({ top: 0, behavior: "smooth" });
        }, 50);
      }
    }
  };

  const retrocederPaso = () => {
    if (pasoActual > 1) {
      setPasoActual((prev) => (prev - 1) as any);
      setErrorPaso("");
      // Scroll al inicio del wizard body
      setTimeout(() => {
        wizardBodyRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      }, 50);
    }
  };

  // Abrir wizard en un paso solo si los pasos previos están validados
  const intentarIrAPaso = (destino: 1 | 2 | 3 | 4 | 5) => {
    if (destino <= pasoActual) {
      setPasoActual(destino);
      setErrorPaso("");
      setModalOpen(true);
      return;
    }

    for (let i = 1; i < destino; i++) {
      if (!validarPaso(i)) {
        setPasoActual(i as any);
        setModalOpen(true);
        return;
      }
    }
    setPasoActual(destino);
    setErrorPaso("");
    setModalOpen(true);
  };

  /* ─────────────────────────────────────────────────────────────────────────
     ENVÍO FINAL A WHATSAPP
     ───────────────────────────────────────────────────────────────────────── */
  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validarPaso(4)) return;

    const fechaTexto = diaObj.esDomingo
      ? `${diaObj.label} (Consulta especial / Urgencia WhatsApp)`
      : `${diaObj.label} a las ${horaSeleccionada}`;

    const nombreCompleto = `${nombres.trim()} ${apellidos.trim()}`;
    const edadTexto = `${edad.trim()} ${unidadEdad}`;

    // Emojis de color: el endpoint api.whatsapp.com conserva los 4 bytes.
    // Con wa.me, el redirect los convertía en "�".
    const ic = {
      header: "👋",
      patient: "👤",
      whatsapp: "📱",
      local: "📍",
      service: "👁️",
      specialist: "🩺",
      value: "💳",
      date: "📅",
      duration: "⏱️",
      symptoms: "🩺",
      lenses: "👓",
      search: "🎯",
      id: "🆔",
      city: "🏙️",
    };

    const lineas = [
      `${ic.header} *SOLICITUD DE CITA — ÓPTICA LOJA*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `${ic.patient} *Paciente:* ${nombreCompleto} (${edadTexto})`,
      paraQuien === "otro" && nombreReserva.trim() ? `${ic.patient} *Reserva a nombre de:* ${nombreReserva.trim()}` : "",
      `${ic.whatsapp} *WhatsApp:* ${whatsapp.trim()}`,
      `${ic.local} *Local:* ${localElegido.nombre} (${localElegido.referencia})`,
      `${ic.service} *Servicio:* ${servicioElegido.titulo}`,
      especialistaElegido
        ? `${ic.specialist} *Especialista:* ${especialistaElegido.nombre}${especialistaElegido.horario ? ` — ${especialistaElegido.horario}` : ""}`
        : "",
      `${ic.value} *Valor:* ${servicioElegido.precio}${servicioElegido.nota ? ` (${servicioElegido.nota})` : ""}`,
      `${ic.date} *Fecha y Turno:* ${fechaTexto}`,
      servicioElegido.duracion ? `${ic.duration} *Duración estimada:* ${servicioElegido.duracion}` : "",
      sintomas.length > 0 ? `${ic.symptoms} *Molestias:* ${sintomas.join(", ")}` : "",
      `${ic.lenses} *Uso actual de lentes:* ${usaLentes}`,
      buscaArmazon.length > 0 ? `${ic.search} *Busca armazones:* ${buscaArmazon.join(", ")}` : "",
      cedula.trim() ? `${ic.id} *Cédula:* ${cedula.trim()}` : "",
      ciudad.trim() ? `${ic.city} *Ciudad:* ${ciudad.trim()}` : "",
      `━━━━━━━━━━━━━━━━━━━━`,
      `Por favor confirmarme la disponibilidad del turno. ¡Muchas gracias!`,
    ].filter(Boolean);

    const mensaje = lineas.join("\n");
    window.open(waLinkLocal(mensaje), "_blank", "noopener,noreferrer");
    setModalOpen(false);
  };

  return (
    <section className="cr-section" id={modalOnly ? undefined : "citas"} aria-labelledby={modalOnly ? undefined : "cr-title-main"} style={modalOnly ? { padding: 0, margin: 0, background: "transparent", border: "none", minHeight: 0 } : undefined}>
      <div className={modalOnly ? "" : "cr-wrap"}>
        {!modalOnly && (
        <div className="cr-desktop-grid">
          {/* ──── COLUMNA 1 (IZQUIERDA): Información, 3 Tarjetas y Banner ──── */}
          <div className="cr-col-info">
            <div className="cr-header">
              <span className="badge badge--soft">Agenda tu cita</span>
              <h2 id="cr-title-main" className="cr-title">
                Elige tu <span className="cr-highlight">sede</span>
              </h2>
              <p className="cr-lead">
                Estamos cerca de ti para brindarte una atención visual profesional y personalizada.
              </p>
            </div>

            {/* Opciones principales: Optometría, Oftalmología y Seguimiento */}
            <div className="cr-service-choices">
              <button
                type="button"
                className={`cr-service-choice ${servicioId === "examen" ? "is-active" : ""}`}
                onClick={() => elegirServicioPanel("examen")}
              >
                <span className="cr-service-choice__head">
                  <span className="cr-service-choice__emoji" aria-hidden="true">👁️</span>
                  <span className="cr-service-choice__tag">Más solicitado</span>
                </span>
                <strong className="cr-service-choice__title">Examen de Optometría</strong>
                <span className="cr-service-choice__desc">Medida de la vista y diagnóstico refractivo.</span>
                <span className="cr-service-choice__meta">
                  <span>⏱️ 30 minutos</span>
                  <span>👤 Optometrista</span>
                </span>
                <span className="cr-service-choice__price">
                  $15 <small>· Gratis al comprar tus lentes</small>
                </span>
              </button>

              <button
                type="button"
                className={`cr-service-choice ${servicioId === "consulta" ? "is-active" : ""}`}
                onClick={() => elegirServicioPanel("consulta")}
              >
                <span className="cr-service-choice__head">
                  <span className="cr-service-choice__emoji" aria-hidden="true">🩺</span>
                  <span className="cr-service-choice__tag">Consulta médica</span>
                </span>
                <strong className="cr-service-choice__title">Consulta Oftalmológica</strong>
                <span className="cr-service-choice__desc">Evaluación médica integral de salud ocular.</span>
                <span className="cr-service-choice__meta">
                  <span>⏱️ 30 minutos</span>
                  <span>👤 Oftalmólogo</span>
                </span>
                <span className="cr-service-choice__price">Valor: $50</span>
                <span className="cr-service-choice__note">Solo en Lomas Visión (24 de Mayo)</span>
              </button>

              <div className="cr-service-choice cr-service-choice--tracking">
                <span className="cr-service-choice__head">
                  <span className="cr-service-choice__emoji" aria-hidden="true">📦</span>
                  <span className="cr-service-choice__tag">Seguimiento</span>
                </span>
                <strong className="cr-service-choice__title">¿Ya solicitaste tus lentes?</strong>
                <span className="cr-service-choice__desc">Consulta el estado de tu pedido y verifica si ya están listos para entrega.</span>
                <a
                  href={waLink("Hola Óptica Loja, quisiera consultar si mis lentes ya están listos. Están a nombre de: ")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Consultar estado aquí →
                </a>
              </div>
            </div>
          </div>

          {/* ──── COLUMNA 2 (DERECHA): Selector Directo del Paso 1 (3 Sedes con Foto) ──── */}
          <div className="cr-col-booking">
            <div className="cr-booking-card" ref={bookingCardRef}>
              {/* Stepper visual de 5 pasos */}
              <ol className="cr-inline-stepper" aria-label="Progreso de agendamiento">
                {[
                  { n: 1, label: "Sede" },
                  { n: 2, label: "Servicio" },
                  { n: 3, label: "Fecha" },
                  { n: 4, label: "Hora" },
                  { n: 5, label: "Confirmación" },
                ].map((step) => (
                  <li
                    key={step.n}
                    className={`cr-inline-stepper__item ${step.n === 1 ? "is-active" : ""}`}
                  >
                    <span className="cr-inline-stepper__num">{step.n}</span>
                    <span className="cr-inline-stepper__label">{step.label}</span>
                  </li>
                ))}
              </ol>

              <div className="cr-booking-card__header">
                <div className="cr-booking-card__badge-row">
                  <span className="cr-booking-card__tag">Paso 1 de 5</span>
                  <span className="cr-booking-card__steps-badge">Elige tu sede</span>
                </div>
                <h3 className="cr-booking-card__title">¿En cuál de nuestros locales quieres atenderte?</h3>
                <p className="cr-booking-card__desc">
                  Selecciona la sede más cercana a ti con optometristas y tecnología diagnóstica.
                </p>
              </div>

              {/* Selector directo de las 3 sedes con foto */}
              <div className="cr-inline-local-list" role="radiogroup" aria-label="Sede de atención">
                {LOCALES.map((l, idx) => {
                  const isSelected = localId === l.id;
                  const bloqueada = servicioId === "consulta" && l.id !== "24demayo";
                  return (
                    <div
                      key={l.id}
                      role="radio"
                      aria-checked={isSelected}
                      aria-disabled={bloqueada}
                      tabIndex={bloqueada ? -1 : 0}
                      onClick={() => {
                        if (bloqueada) {
                          setErrorPaso("La consulta oftalmológica solo está disponible en Lomas Visión (24 de Mayo).");
                          return;
                        }
                        setLocalId(l.id);
                        setErrorPaso("");
                      }}
                      onKeyDown={(e) => {
                        if (e.key === " " || e.key === "Enter") {
                          e.preventDefault();
                          if (bloqueada) {
                            setErrorPaso("La consulta oftalmológica solo está disponible en Lomas Visión (24 de Mayo).");
                            return;
                          }
                          setLocalId(l.id);
                          setErrorPaso("");
                        }
                      }}
                      className={`cr-inline-local-row ${isSelected ? "is-selected" : ""} ${
                        l.proximamente ? "is-coming-soon" : ""
                      } ${bloqueada ? "is-blocked" : ""}`}
                    >
                      {/* Indicador de Radio */}
                      <span className="cr-inline-radio" aria-hidden="true">
                        {isSelected && <span className="cr-inline-radio-dot" />}
                      </span>

                      {/* Miniatura / Foto del Local */}
                      <div className="cr-inline-thumb">
                        <Image
                          src={l.foto}
                          alt={l.nombre}
                          width={72}
                          height={54}
                          className="cr-inline-thumb-img"
                        />
                      </div>

                      {/* Información de la Sede */}
                      <div className="cr-inline-local-info">
                        <div className="cr-inline-local-title-row">
                          <strong className="cr-inline-local-name">
                            {l.nombre}
                          </strong>
                          {l.proximamente && (
                            <span className="cr-badge-proximamente">Próximamente</span>
                          )}
                          {bloqueada && (
                            <span className="cr-badge-solo-lomas">Solo Lomas Visión</span>
                          )}
                        </div>
                        <p className="cr-inline-local-ref">{l.referencia}</p>
                        <span className="cr-inline-local-hours">⏰ {l.horario}</span>
                      </div>

                      {/* Link a Google Maps */}
                      {l.gmapsUrl && (
                        <a
                          href={l.gmapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="cr-inline-map-link"
                          title={`Ver ${l.nombre} en Google Maps`}
                        >
                          Cómo llegar ↗
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Mensaje de alerta si intenta elegir la sede Próximamente */}
              {errorPaso && !modalOpen && (
                <div className="cr-inline-error" role="alert">
                  <span>⚠️ {errorPaso}</span>
                </div>
              )}

              {/* Botón de acción: Pasa directo al Paso 2 en el modal */}
              <div className="cr-booking-card__action">
                <button
                  type="button"
                  className="btn btn--primary cr-open-wizard-btn"
                  onClick={() => {
                    if (localElegido.proximamente) {
                      setErrorPaso("Esta sede abrirá próximamente en el centro de Loja. Por favor elige Matriz 10 de Agosto o Sucursal 24 de Mayo para tu cita de hoy.");
                      return;
                    }
                    setErrorPaso("");
                    setPasoActual(2);
                    setModalOpen(true);
                  }}
                >
                  <span>Siguiente: Elegir Servicio → (Paso 2 de 5)</span>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
                <small className="cr-booking-card__note">
                  🔒 Confirmación directa por WhatsApp sin cargos anticipados
                </small>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════════
            POPUP MODAL WIZARD: 5 PASOS BLINDADOS
            Local (con fotos de cada sede) → Servicio → Tus datos → Fecha → Confirmar
            ═══════════════════════════════════════════════════════════════════════ */}
        {modalOpen &&
          typeof document !== "undefined" &&
          createPortal(
          <div className="cr-modal-backdrop" onClick={() => setModalOpen(false)}>
            <div
              className="cr-modal-dialog"
              ref={wizardBodyRef}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cr-modal-heading"
            >
              {/* Botón cerrar */}
              <button
                type="button"
                className="cr-modal-close"
                onClick={() => setModalOpen(false)}
                aria-label="Cerrar ventana de agendamiento"
              >
                ✕
              </button>

              {/* Cabecera del Wizard con los 5 Pasos */}
              <div className="cr-wizard-header">
                <div className="cr-wizard-header-top">
                  <h3 id="cr-modal-heading" className="cr-wizard-header-title">
                    Datos para tu cita
                  </h3>
                  <span className="cr-wizard-step-counter">
                    Paso {pasoActual} de 5
                  </span>
                </div>

                {/* Barra de Progreso */}
                <div className="cr-wizard-progress">
                  <div
                    className="cr-wizard-progress-bar"
                    style={{ width: `${(pasoActual / 5) * 100}%` }}
                  />
                </div>

                {/* Indicadores de Pasos (Navegación Defensiva) */}
                <ol className="cr-wizard-progreso-list">
                  {[
                    { n: 1, label: "Local" },
                    { n: 2, label: "Servicio" },
                    { n: 3, label: "Tus datos" },
                    { n: 4, label: "Fecha" },
                    { n: 5, label: "Confirmar" },
                  ].map((p) => {
                    const isPassed = p.n < pasoActual;
                    const isActive = p.n === pasoActual;
                    return (
                      <li
                        key={p.n}
                        className={`cr-progreso-item ${isActive ? "activo" : ""} ${isPassed ? "hecho" : ""}`}
                        onClick={() => intentarIrAPaso(p.n as any)}
                        style={{ cursor: isPassed ? "pointer" : "default" }}
                        title={isPassed ? `Volver a ${p.label}` : p.label}
                      >
                        <span className="cr-progreso-dot">
                          {isPassed ? "✓" : p.n}
                        </span>
                        <span className="cr-progreso-text">{p.label}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Alerta de error si falta validar algún campo */}
              {errorPaso && (
                <div className="cr-error-banner" role="alert">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <span>{errorPaso}</span>
                </div>
              )}

              {/* ══════════════ CUERPO DE CADA PASO ══════════════ */}
              <div className="cr-wizard-body">
                {/* ──── PASO 1: LOCAL (Con fotos de cada sede y la 3ra Próximamente) ──── */}
                {pasoActual === 1 && (
                  <fieldset className="cr-paso-fieldset">
                    <legend className="cr-paso-legend">
                      ¿En cuál de nuestros locales quieres atenderte?
                    </legend>

                    <div className="cr-opciones-local">
                      {LOCALES.map((l, idx) => {
                        const isSelected = localId === l.id;
                        const bloqueada = servicioId === "consulta" && l.id !== "24demayo";
                        return (
                          <label
                            key={l.id}
                            className={`cr-opcion-local-card ${isSelected ? "cr-opcion-local-card--active" : ""} ${l.proximamente ? "cr-opcion-local-card--coming-soon" : ""} ${bloqueada ? "cr-opcion-local-card--blocked" : ""}`}
                            onClick={(e) => {
                              if (bloqueada) {
                                e.preventDefault();
                                setErrorPaso("La consulta oftalmológica solo está disponible en Lomas Visión (24 de Mayo).");
                              }
                            }}
                          >
                            <input
                              type="radio"
                              name="local_sel"
                              value={l.id}
                              checked={isSelected}
                              disabled={bloqueada}
                              onChange={() => {
                                setLocalId(l.id);
                                setErrorPaso("");
                              }}
                              className="sr-only"
                            />

                            {/* Foto del local */}
                            <div className="cr-local-thumb-wrap">
                              <Image
                                src={l.foto}
                                alt={`Fachada e instalaciones de ${l.nombre}`}
                                width={120}
                                height={90}
                                className="cr-local-thumb-img"
                              />
                            </div>

                            <div className="cr-local-card-info">
                              <div className="cr-local-card-title-row">
                                <strong className="cr-local-card-title">{l.nombre}</strong>
                                {l.proximamente && (
                                  <span className="cr-badge-proximamente">Próximamente</span>
                                )}
                                {bloqueada && (
                                  <span className="cr-badge-solo-lomas">Solo Lomas Visión</span>
                                )}
                              </div>
                              <p className="cr-local-card-desc">{l.referencia}</p>
                              <span className="cr-local-card-hours">⏰ {l.horario}</span>
                            </div>

                            {l.gmapsUrl ? (
                              <a
                                href={l.gmapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cr-local-map-link"
                                onClick={(e) => e.stopPropagation()}
                              >
                                Cómo llegar ↗
                              </a>
                            ) : (
                              <span className="cr-local-soon-tag">Nueva Sede</span>
                            )}
                          </label>
                        );
                      })}
                    </div>

                    <div className="cr-wizard-footer">
                      <button
                        type="button"
                        className="btn btn--primary cr-wizard-btn-next"
                        onClick={avanzarPaso}
                      >
                        <span>Siguiente: Elegir Servicio →</span>
                      </button>
                    </div>
                  </fieldset>
                )}

                {/* ──── PASO 2: SERVICIO ──── */}
                {pasoActual === 2 && (
                  <fieldset className="cr-paso-fieldset">
                    <legend className="cr-paso-legend">¿Cómo podemos ayudarte hoy?</legend>

                    <div className="cr-opciones-servicios">
                      {SERVICIOS.map((s) => {
                        const isSelected = servicioId === s.id;
                        return (
                          <label
                            key={s.id}
                            className={`cr-opcion-servicio-card ${isSelected ? "cr-opcion-servicio-card--active" : ""}`}
                          >
                            <input
                              type="radio"
                              name="servicio_sel"
                              value={s.id}
                              checked={isSelected}
                              onChange={() => cambiarServicio(s.id)}
                              className="sr-only"
                            />
                            <div className="cr-servicio-card-icon" aria-hidden="true">
                              {s.icono}
                            </div>
                            <div className="cr-servicio-card-body">
                              <div className="cr-servicio-card-header">
                                <strong className="cr-servicio-card-title">{s.titulo}</strong>
                                <span className="cr-servicio-price-tag">{s.precio}</span>
                              </div>
                              <p className="cr-servicio-card-desc">{s.descripcion}</p>

                              <div className="cr-servicio-tags">
                                {s.duracion && <span className="cr-tag-pill">⏱️ {s.duracion}</span>}
                                {s.atiende && <span className="cr-tag-pill">👤 {s.atiende}</span>}
                                {s.nota && <span className="cr-tag-pill cr-tag-pill--green">✓ {s.nota}</span>}
                              </div>
                            </div>
                          </label>
                        );
                      })}
                    </div>

                    {servicioId === "examen" && (
                      <div className="cr-especialista-block">
                        <span className="cr-group-label">Especialista asignado</span>
                        <div className="cr-especialista-fixed">
                          <span aria-hidden="true">👤</span>
                          <strong>Mgtr. Fernando Lomas</strong>
                          <span>· Optometría</span>
                        </div>
                      </div>
                    )}

                    {servicioId === "consulta" && (
                      <div className="cr-especialista-block">
                        <span className="cr-group-label">Elige al oftalmólogo</span>
                        <div className="cr-especialistas-grid">
                          {especialistasDelServicio.map((e) => {
                            const isSelected = especialistaId === e.id;
                            return (
                              <label
                                key={e.id}
                                className={`cr-especialista-card ${isSelected ? "is-selected" : ""}`}
                              >
                                <input
                                  type="radio"
                                  name="especialista_sel"
                                  value={e.id}
                                  checked={isSelected}
                                  onChange={() => {
                                    setEspecialistaId(e.id);
                                    setErrorPaso("");
                                  }}
                                  className="sr-only"
                                />
                                <strong>{e.nombre}</strong>
                                <small>
                                  {e.area}
                                  {e.horario ? ` · ${e.horario}` : ""}
                                </small>
                              </label>
                            );
                          })}
                        </div>
                        {especialistaId === "victor" && (
                          <p className="cr-especialista-hint">
                            El Dr. Víctor Lomas atiende solo de lunes a viernes, de 16:30 a 19:00.
                          </p>
                        )}
                      </div>
                    )}

                    <div className="cr-wizard-footer cr-wizard-footer--between">
                      <button
                        type="button"
                        className="btn btn--ghost cr-wizard-btn-back"
                        onClick={retrocederPaso}
                      >
                        ← Atrás
                      </button>
                      <button
                        type="button"
                        className="btn btn--primary cr-wizard-btn-next"
                        onClick={avanzarPaso}
                      >
                        <span>
                          {servicioElegido.esWhatsAppDirecto ? "Escribir a WhatsApp →" : "Siguiente: Tus datos →"}
                        </span>
                      </button>
                    </div>
                  </fieldset>
                )}

                {/* ──── PASO 3: TUS DATOS ──── */}
                {pasoActual === 3 && (
                  <fieldset className="cr-paso-fieldset">
                    <legend className="cr-paso-legend">Tus datos</legend>

                    {/* ¿Para quién es la cita? */}
                    <div className="cr-field-group">
                      <label className="cr-group-label">¿Para quién es la cita?</label>
                      <div className="cr-chips-row">
                        <label className={`cr-chip-btn ${paraQuien === "mi" ? "is-selected" : ""}`}>
                          <input
                            type="radio"
                            name="quien"
                            value="mi"
                            checked={paraQuien === "mi"}
                            onChange={() => setParaQuien("mi")}
                            className="sr-only"
                          />
                          Para mí
                        </label>
                        <label className={`cr-chip-btn ${paraQuien === "otro" ? "is-selected" : ""}`}>
                          <input
                            type="radio"
                            name="quien"
                            value="otro"
                            checked={paraQuien === "otro"}
                            onChange={() => setParaQuien("otro")}
                            className="sr-only"
                          />
                          Para un familiar u otra persona
                        </label>
                      </div>
                    </div>

                    {/* Nombres y Apellidos */}
                    <div className="cr-inputs-grid-2">
                      <div className="cr-field">
                        <label htmlFor="cr-nombres" className="cr-label">Nombres del paciente *</label>
                        <input
                          id="cr-nombres"
                          type="text"
                          required
                          placeholder="Ej.: María José"
                          value={nombres}
                          onChange={(e) => {
                            setNombres(e.target.value);
                            setErrorPaso("");
                          }}
                          className="cr-input"
                          autoComplete="given-name"
                        />
                      </div>
                      <div className="cr-field">
                        <label htmlFor="cr-apellidos" className="cr-label">Apellidos *</label>
                        <input
                          id="cr-apellidos"
                          type="text"
                          required
                          placeholder="Ej.: González Ruiz"
                          value={apellidos}
                          onChange={(e) => {
                            setApellidos(e.target.value);
                            setErrorPaso("");
                          }}
                          className="cr-input"
                          autoComplete="family-name"
                        />
                      </div>
                    </div>

                    {/* Si es para otra persona: Nombre de quien reserva */}
                    {paraQuien === "otro" && (
                      <div className="cr-field">
                        <label htmlFor="cr-reserva" className="cr-label">Tu nombre (quien reserva) *</label>
                        <input
                          id="cr-reserva"
                          type="text"
                          required
                          placeholder="Ej.: Juan González"
                          value={nombreReserva}
                          onChange={(e) => setNombreReserva(e.target.value)}
                          className="cr-input"
                          autoComplete="name"
                        />
                      </div>
                    )}

                    {/* WhatsApp y Edad */}
                    <div className="cr-inputs-grid-2">
                      <div className="cr-field">
                        <label htmlFor="cr-whatsapp" className="cr-label">WhatsApp *</label>
                        <input
                          id="cr-whatsapp"
                          type="tel"
                          required
                          placeholder="098 123 4567"
                          value={whatsapp}
                          onChange={(e) => {
                            setWhatsapp(e.target.value);
                            setErrorPaso("");
                          }}
                          className="cr-input"
                          autoComplete="tel"
                        />
                        <small className="cr-field-hint">
                          Te enviaremos la confirmación y recordatorio a este WhatsApp.
                        </small>
                      </div>

                      <div className="cr-field">
                        <label htmlFor="cr-edad" className="cr-label">Edad del paciente *</label>
                        <div className="cr-edad-wrap">
                          <input
                            id="cr-edad"
                            type="number"
                            min="1"
                            max="110"
                            required
                            placeholder="Ej.: 32"
                            value={edad}
                            onChange={(e) => {
                              setEdad(e.target.value);
                              setErrorPaso("");
                            }}
                            className="cr-input cr-edad-input"
                          />
                          <select
                            value={unidadEdad}
                            onChange={(e) => setUnidadEdad(e.target.value as any)}
                            className="cr-select cr-edad-select"
                            aria-label="Unidad de edad"
                          >
                            <option value="años">años</option>
                            <option value="meses">meses</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* ¿Qué molestias tienes? (Chips opcionales) */}
                    <div className="cr-field-group">
                      <label className="cr-group-label">
                        ¿Qué molestias tienes? <small className="cr-optional">(Puedes elegir varias)</small>
                      </label>
                      <div className="cr-chips-cloud">
                        {SINTOMAS_LIST.map((s) => {
                          const isChecked = sintomas.includes(s);
                          return (
                            <button
                              key={s}
                              type="button"
                              className={`cr-chip-pill ${isChecked ? "is-checked" : ""}`}
                              onClick={() => toggleSintoma(s)}
                            >
                              {isChecked ? "✓ " : "+ "}
                              {s}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* ¿Usas lentes ahora? */}
                    <div className="cr-field-group">
                      <label className="cr-group-label">¿Usas lentes actualmente?</label>
                      <div className="cr-chips-row">
                        {["Sí, de armazón", "Sí, de contacto", "No uso lentes"].map((opt) => (
                          <label
                            key={opt}
                            className={`cr-chip-btn ${usaLentes === opt ? "is-selected" : ""}`}
                          >
                            <input
                              type="radio"
                              name="usa_lentes"
                              value={opt}
                              checked={usaLentes === opt}
                              onChange={() => setUsaLentes(opt)}
                              className="sr-only"
                            />
                            {opt}
                          </label>
                        ))}
                      </div>
                    </div>

                    {/* Completa tu ficha médica (Detalles desplegables opcionales) */}
                    <details className="cr-ficha-extra">
                      <summary className="cr-ficha-summary">
                        <strong>Completa tu ficha médica</strong>
                        <small>(opcional · así entras más rápido)</small>
                      </summary>
                      <div className="cr-ficha-body">
                        <div className="cr-inputs-grid-2">
                          <div className="cr-field">
                            <label htmlFor="cr-cedula" className="cr-label">Cédula</label>
                            <input
                              id="cr-cedula"
                              type="text"
                              maxLength={10}
                              placeholder="10 dígitos"
                              value={cedula}
                              onChange={(e) => setCedula(e.target.value)}
                              className="cr-input"
                            />
                          </div>
                          <div className="cr-field">
                            <label htmlFor="cr-ciudad" className="cr-label">Ciudad o cantón</label>
                            <input
                              id="cr-ciudad"
                              type="text"
                              placeholder="Ej.: Loja, Catamayo, Zamora..."
                              value={ciudad}
                              onChange={(e) => setCiudad(e.target.value)}
                              className="cr-input"
                            />
                          </div>
                        </div>

                        <div className="cr-field-group" style={{ marginTop: "1rem" }}>
                          <label className="cr-group-label">
                            ¿Qué tipo de armazón o lunas buscas? <small className="cr-optional">(opcional)</small>
                          </label>
                          <div className="cr-chips-cloud">
                            {BUSCA_LIST.map((b) => {
                              const isChecked = buscaArmazon.includes(b);
                              return (
                                <button
                                  key={b}
                                  type="button"
                                  className={`cr-chip-pill ${isChecked ? "is-checked" : ""}`}
                                  onClick={() => toggleBusca(b)}
                                >
                                  {isChecked ? "✓ " : "+ "}
                                  {b}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </details>

                    {/* Checkbox Obligatorio de Privacidad */}
                    <label className="cr-consentimiento">
                      <input
                        type="checkbox"
                        checked={aceptoPrivacidad}
                        onChange={(e) => setAceptoPrivacidad(e.target.checked)}
                        className="cr-checkbox"
                        required
                      />
                      <span>
                        Acepto que Óptica Loja use estos datos, incluidos los de mi salud visual, solo para mi cita y mi historia clínica, y que me escriba por WhatsApp (Ley Orgánica de Protección de Datos Personales del Ecuador).
                      </span>
                    </label>

                    <div className="cr-wizard-footer cr-wizard-footer--between">
                      <button
                        type="button"
                        className="btn btn--ghost cr-wizard-btn-back"
                        onClick={retrocederPaso}
                      >
                        ← Atrás
                      </button>
                      <button
                        type="button"
                        className="btn btn--primary cr-wizard-btn-next"
                        onClick={avanzarPaso}
                      >
                        <span>Siguiente: Elegir Fecha →</span>
                      </button>
                    </div>
                  </fieldset>
                )}

                {/* ──── PASO 4: FECHA Y HORA ──── */}
                {pasoActual === 4 && (
                  <fieldset className="cr-paso-fieldset">
                    <legend className="cr-paso-legend">¿Cuándo te gustaría visitarnos?</legend>

                    {/* Selector de Día */}
                    <div className="cr-field">
                      <label htmlFor="cr-dia-sel" className="cr-label">Día de preferencia</label>
                      <select
                        id="cr-dia-sel"
                        value={diaSeleccionado}
                        onChange={(e) => setDiaSeleccionado(e.target.value)}
                        className="cr-select"
                      >
                        {dias.map((d) => (
                          <option key={d.iso} value={d.iso}>
                            {d.label} {d.esDomingo ? "· (Cerrado regular · Urgencias)" : ""}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Selección de Turno de 30 minutos o Aviso de Domingo */}
                    {victorFueraDeHorario ? (
                      <div className="cr-aviso-domingo" style={{ background: "#eff6ff", borderColor: "#bfdbfe" }}>
                        <strong className="cr-aviso-domingo-title" style={{ color: "#1e40af" }}>
                          🩺 El Dr. Víctor Lomas atiende de lunes a viernes
                        </strong>
                        <p className="cr-aviso-domingo-desc" style={{ color: "#1d4ed8" }}>
                          Su horario es de 16:30 a 19:00. Elige un día entre semana o cambia de especialista en el paso anterior.
                        </p>
                      </div>
                    ) : diaObj.esDomingo ? (
                      <div className="cr-aviso-domingo">
                        <strong className="cr-aviso-domingo-title">
                          👓 Atención los domingos (Cerrado en sede física)
                        </strong>
                        <p className="cr-aviso-domingo-desc">
                          Nuestros locales permanecen cerrados los domingos. Si requieres atención de urgencia oftalmológica o deseas dejar tu turno agendado para el lunes, envíanos tu mensaje por WhatsApp.
                        </p>
                      </div>
                    ) : horariosDisponibles.length === 0 ? (
                      <div className="cr-aviso-domingo" style={{ background: "#fef3c7", borderColor: "#fde68a" }}>
                        <strong className="cr-aviso-domingo-title" style={{ color: "#92400e" }}>
                          🌙 Ya hemos cerrado la atención regular por hoy
                        </strong>
                        <p className="cr-aviso-domingo-desc" style={{ color: "#b45309" }}>
                          Por favor selecciona el día de mañana u otra fecha próxima para reservar tu turno con anticipación, o escríbenos directamente por WhatsApp si tienes una urgencia.
                        </p>
                      </div>
                    ) : (
                      <div className="cr-field-group">
                        <label className="cr-group-label">
                          Hora de atención <small className="cr-optional">Turnos de 30 minutos (Horario Ecuador)</small>
                        </label>
                        <div className="cr-horas-grid">
                          {horariosDisponibles.map((h) => {
                            const isSelected = horaSeleccionada === h;
                            return (
                              <button
                                key={h}
                                type="button"
                                className={`cr-hora-btn ${isSelected ? "cr-hora-btn--active" : ""}`}
                                onClick={() => {
                                  setHoraSeleccionada(h);
                                  setErrorPaso("");
                                }}
                              >
                                {h}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <div className="cr-wizard-footer cr-wizard-footer--between">
                      <button
                        type="button"
                        className="btn btn--ghost cr-wizard-btn-back"
                        onClick={retrocederPaso}
                      >
                        ← Atrás
                      </button>
                      <button
                        type="button"
                        className="btn btn--primary cr-wizard-btn-next"
                        onClick={avanzarPaso}
                      >
                        <span>
                          {victorFueraDeHorario
                            ? "Elige otro día →"
                            : diaObj.esDomingo
                              ? "Consultar urgencia por WhatsApp →"
                              : horariosDisponibles.length === 0
                                ? "Elige otra fecha →"
                                : "Siguiente: Revisar cita →"}
                        </span>
                      </button>
                    </div>
                  </fieldset>
                )}

                {/* ──── PASO 5: REVISA Y CONFIRMAR ──── */}
                {pasoActual === 5 && (
                  <form onSubmit={handleFinalSubmit} className="cr-paso-fieldset">
                    <legend className="cr-paso-legend">Revisa tu cita</legend>

                    <dl className="cr-resumen-dl">
                      <div className="cr-resumen-row">
                        <dt>Paciente</dt>
                        <dd>
                          <strong>{nombres} {apellidos}</strong>, {edad} {unidadEdad}
                        </dd>
                      </div>

                      {paraQuien === "otro" && nombreReserva && (
                        <div className="cr-resumen-row">
                          <dt>Reserva a nombre de</dt>
                          <dd>{nombreReserva}</dd>
                        </div>
                      )}

                      <div className="cr-resumen-row">
                        <dt>WhatsApp</dt>
                        <dd>{whatsapp}</dd>
                      </div>

                      <div className="cr-resumen-row">
                        <dt>Local</dt>
                        <dd>
                          <strong>{localElegido.nombre}</strong> — {localElegido.referencia}
                        </dd>
                      </div>

                      <div className="cr-resumen-row">
                        <dt>Servicio</dt>
                        <dd>
                          <strong>{servicioElegido.titulo}</strong>
                        </dd>
                      </div>

                      {especialistaElegido && (
                        <div className="cr-resumen-row">
                          <dt>Especialista</dt>
                          <dd>
                            <strong>{especialistaElegido.nombre}</strong>
                            {especialistaElegido.horario ? ` — ${especialistaElegido.horario}` : ""}
                          </dd>
                        </div>
                      )}

                      <div className="cr-resumen-row">
                        <dt>Valor</dt>
                        <dd>
                          <span className="cr-badge-resumen-valor">{servicioElegido.precio}</span>
                          {servicioElegido.nota && <small> · {servicioElegido.nota}</small>}
                        </dd>
                      </div>

                      <div className="cr-resumen-row">
                        <dt>Fecha y Turno</dt>
                        <dd>
                          <strong>
                            {diaObj.esDomingo
                              ? `${diaObj.label} (Cerrado · Coordinación por WhatsApp)`
                              : `${diaObj.label}, ${horaSeleccionada}`}
                          </strong>
                        </dd>
                      </div>

                      {servicioElegido.duracion && !diaObj.esDomingo && (
                        <div className="cr-resumen-row">
                          <dt>Duración</dt>
                          <dd>{servicioElegido.duracion}</dd>
                        </div>
                      )}

                      {sintomas.length > 0 && (
                        <div className="cr-resumen-row">
                          <dt>Molestias informadas</dt>
                          <dd>{sintomas.join(", ")}</dd>
                        </div>
                      )}

                      {buscaArmazon.length > 0 && (
                        <div className="cr-resumen-row">
                          <dt>Armazones de interés</dt>
                          <dd>{buscaArmazon.join(", ")}</dd>
                        </div>
                      )}
                    </dl>

                    <div className="cr-submit-box">
                      <div className="cr-wizard-footer cr-wizard-footer--between" style={{ width: "100%", border: "none", padding: 0 }}>
                        <button
                          type="button"
                          className="btn btn--ghost cr-wizard-btn-back"
                          onClick={retrocederPaso}
                        >
                          ← Atrás
                        </button>

                        <button type="submit" className="btn btn--primary cr-submit-btn">
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                          </svg>
                          <span>Confirmar por WhatsApp</span>
                        </button>
                      </div>

                      <p className="cr-note">
                        🔒 Se abrirá WhatsApp con los datos de tu cita ya redactados: solo toca enviar. Tu cita queda confirmada inmediatamente cuando el equipo de Óptica Loja te responda.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>

      <style jsx global>{`
        /* Selección mucho más visible en todos los pasos */
        .cr-inline-local-row.is-selected,
        .cr-opcion-local-card--active,
        .cr-opcion-servicio-card--active,
        .cr-chip-btn.is-selected,
        .cr-hora-btn--active {
          background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%) !important;
          border: 2px solid #0284c7 !important;
          box-shadow: 0 6px 18px rgba(2, 132, 199, 0.22) !important;
          color: #0c4a6e !important;
        }
        .cr-hora-btn--active {
          background: #0284c7 !important;
          color: #ffffff !important;
        }
        @media (max-width: 640px) {
          .cr-modal-backdrop {
            padding: 0.5rem 0.5rem 74px !important;
            align-items: center !important;
          }
          .cr-modal-dialog {
            box-sizing: border-box !important;
            width: calc(100vw - 1rem) !important;
            max-width: 100% !important;
            max-height: calc(100dvh - 88px) !important;
            padding: 0.9rem !important;
            overflow-x: hidden !important;
          }
          .cr-modal-dialog .cr-wizard-footer--between {
            display: grid !important;
            grid-template-columns: auto 1fr !important;
            flex-direction: row !important;
            gap: 0.55rem !important;
            align-items: stretch !important;
          }
          .cr-modal-dialog .cr-wizard-btn-back {
            width: auto !important;
            padding-inline: 0.9rem !important;
          }
          .cr-modal-dialog .cr-wizard-btn-next,
          .cr-modal-dialog .cr-submit-btn {
            width: 100% !important;
          }
          .cr-modal-dialog .cr-wizard-header-top {
            padding-right: 2.5rem !important;
          }
          .cr-modal-dialog .cr-paso-legend,
          .cr-modal-dialog .cr-wizard-step-title,
          .cr-modal-dialog .cr-booking-card__title {
            font-size: 0.98rem !important;
            line-height: 1.25 !important;
            white-space: normal !important;
            word-break: break-word !important;
            max-width: 100% !important;
          }
          .cr-modal-dialog .cr-opcion-local-card {
            display: grid !important;
            grid-template-columns: 52px 1fr !important;
            align-items: center !important;
            gap: 0.55rem !important;
            padding: 0.55rem !important;
          }
          .cr-modal-dialog .cr-local-thumb-wrap {
            width: 52px !important;
            height: 42px !important;
          }
          .cr-modal-dialog .cr-local-card-desc {
            font-size: 0.74rem !important;
            line-height: 1.25 !important;
            display: -webkit-box !important;
            -webkit-line-clamp: 2 !important;
            -webkit-box-orient: vertical !important;
            overflow: hidden !important;
          }
          .cr-modal-dialog .cr-local-card-hours,
          .cr-modal-dialog .cr-local-map-link,
          .cr-modal-dialog .cr-local-soon-tag {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}

export default CitaRapidaSection;