# EJEMPLO — idea ficticia

- **Desafío:** ayudar a una biblioteca barrial a seguir pedidos de reserva de libros.
- **Problema:** quien atiende pierde el hilo de los pedidos anotados en distintos lugares. Es una hipótesis, no un hallazgo.
- **Usuario:** la persona que recibe reservas en el mostrador.
- **Solución:** una cuenta por encargado y una lista privada de reservas, con un alta simple.
- **Por qué ahora:** antes de automatizar el préstamo, se puede probar si una sola lista reduce los olvidos.

## Brainstorm

| Idea | Usuario y problema | Demo mínima | ¿Se puede construir y demostrar en un día? |
| --- | --- | --- | --- |
| Lista privada de reservas | Encargado que pierde pedidos | Escribir y volver a ver una reserva | Sí, sin integración (1.º) |
| Turnos de voluntarios | Coordinación sin visibilidad de huecos | Cargar un turno y mostrar la agenda | Sí, sin notificaciones (2.º) |
| Registro de donaciones | Recepción que anota en papel | Cargar una donación y listar entradas | Sí, sin inventario previo (3.º) |
| Recomendaciones de lectura | Lector que no sabe qué llevar | Mostrar recomendaciones verificadas contra el catálogo | No, falta catálogo |
| Red de préstamos interbibliotecas | Bibliotecaria sin stock | Tomar disponibilidad real de dos sistemas | No, requiere integraciones |
| Pago de cuotas en línea | Socio que no puede ir en persona | Cobrar y conciliar una cuota real | No, requiere cuenta e integración |
| Alertas automáticas por mensajería | Encargado que olvida avisar | Entregar y verificar una alerta real | No, falta configurar el canal |
| Inventario con escaneo | Voluntario que tarda en catalogar | Escanear y conciliar con el inventario real | No, falta inventario |
| Validación de membresía física | Encargado que consulta registros dispersos | Leer un carné real y validarlo | No, falta acceso al padrón |
| Buscador de colecciones locales | Lector sin un catálogo unificado | Buscar en catálogos de varias bibliotecas | No, faltan datos compatibles |

## Finalistas del brainstorm

| Puesto | Idea | Qué se puede construir y demostrar en un día |
| --- | --- | --- |
| 1 | Lista privada de reservas | Entrar, registrar una reserva sin datos personales y mostrarla solo en la cuenta propia |
| 2 | Turnos de voluntarios | Crear un turno y mostrarlo en una agenda |
| 3 | Registro de donaciones | Cargar una entrada y verla en el listado |

## Alcance de la demo

- **Entra:** acceso por email, alta y listado privado de reservas. La reserva se guarda en la tabla de notas del scaffold.
- **Queda afuera:** avisos, catálogo e intercambio de reservas entre cuentas.

## Modelo de negocio

- **Quién paga y por qué:** hipótesis: la biblioteca paga una suscripción si reduce el trabajo manual del mostrador.
- **Primer cliente posible:** una biblioteca barrial que recibe reservas; pedir una charla con quien atiende y quien aprueba el gasto.
- **Pricing simple:** piloto sin cargo y una tarifa mensual por biblioteca después, como hipótesis. Monto: sin dato. Validar disposición a pagar en el piloto.
