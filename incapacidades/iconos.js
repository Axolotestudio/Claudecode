  const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
  const I = {
    cerrar: svg('<path d="M6 6l12 12M18 6L6 18"/>'), izq: svg('<path d="M15 6l-6 6 6 6"/>'), der: svg('<path d="M9 6l6 6-6 6"/>'), abajo: svg('<path d="m7 10 5 5 5-5"/>'), flecha: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'), ordenar: svg('<path d="m7 9 5-5 5 5"/><path d="m7 15 5 5 5-5"/>'),
    buscar: svg('<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>'),
    orden: svg('<path d="M8 9l4-4 4 4M8 15l4 4 4-4"/>'), asc: svg('<path d="M8 14l4-4 4 4"/>'), desc: svg('<path d="M8 10l4 4 4-4"/>'),
    pulso: svg('<path d="M3 12h4l3-8 4 16 3-8h4"/>'), calendario: svg('<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 11h16"/>'),
    personas: svg('<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14c2.8 0 5 2.2 5 5"/>'),
    hospital: svg('<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 7v6M9 10h6M10 21v-4h4v4"/>'),
    cama: svg('<path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>'),
    quirofano: svg('<path d="M4 21V7l8-4 8 4v14"/><path d="M9 21v-5h6v5M12 8v5M9.5 10.5h5"/>'),
    consultorio: svg('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 8v6M9 11h6"/>'),
    mapa: svg('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'),
    edificio: svg('<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/>'),
    hamburguesa: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    persona: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>'),
    doc: svg('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>')
  };
