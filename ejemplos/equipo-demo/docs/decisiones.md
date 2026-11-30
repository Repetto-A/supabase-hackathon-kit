# EJEMPLO — idea ficticia

## ADR-001 — Elegir lista de reservas

- **Fecha y estado:** inicio del día simulado · decidida.
- **Contexto:** quedaron tres ideas que se pueden mostrar sin depender de integraciones.
- **Decisión:** la lista de reservas entra en el flujo de alta y listado.
- **Alternativas:** turnos y donaciones; requieren discutir reglas adicionales de agenda o inventario.
- **Consecuencia:** una sola historia para demo y pitch.

## ADR-002 — Reutilizar el scaffold

- **Fecha y estado:** inicio del día simulado · decidida.
- **Contexto:** la reserva de la demo no necesita nombre de lector ni acceso compartido.
- **Decisión:** usar una nota de texto sin datos personales por reserva; probar dos cuentas con RLS.
- **Alternativas:** agregar un catálogo y datos de contacto; quedan fuera del recorrido.
- **Consecuencia:** la demo prueba el flujo, no reemplaza un sistema de préstamos.

## ADR-003 — Recortar estados de reserva

- **Fecha y estado:** checkpoint +4 h simulado · decidida.
- **Contexto:** el equipo todavía no acordó estados útiles.
- **Decisión:** mostrar alta y listado sin marcar reservas como entregadas.
- **Alternativas:** improvisar estados o esconderlos; ninguna valida el problema.
- **Consecuencia:** el pitch presenta el piloto como próximo paso, no como producto terminado.

## ADR-004 — Presentar un piloto, no un tamaño de mercado

- **Fecha y estado:** checkpoint +4 h simulado · decidida.
- **Contexto:** no hay fuentes para sostener tamaño de mercado o precio.
- **Decisión:** mostrar el segmento y pedir una conversación para un piloto; dejar las cifras como sin dato.
- **Alternativas:** extrapolar sin fuentes; descartado.
- **Consecuencia:** la validación comercial queda pendiente.
