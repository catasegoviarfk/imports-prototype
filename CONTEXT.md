## Product Context: Finkargo DMP

### Core Modules
1. **Panel de navegación** - Dashboard with import info and credit limit overview
2. **Módulo de Importaciones** - List of all imports with their associated operations. Each import has different states and multiple documents.
3. **Módulo de Operaciones** - List of all operations across imports. Shows available credit for operations.

### Key Business Rules

**Imports:**
- Each import is tied to an invoice (factura)
- If a user uploads a new invoice that doesn't exist in the platform -> system creates a new import
- If the invoice already exists -> it associates to the existing import

**Operations:**
- An operation must always be tied to an import
- To identify financing, the user needs an invoice + other docs
- Each operation can be up to 70% of the invoice value
- One import can have multiple operations (solicitudes)

**Flow:**
Operaciones -> Registrar importación -> Identificar financiamiento (factura + docs) -> Solicitud de operación -> Detalle de operación

### Navigation Flow
- From Operaciones: user creates an operation with an invoice
- If no import exists for that invoice -> registers as new import
- If invoice already loaded -> associates to existing import -> loads into same import
