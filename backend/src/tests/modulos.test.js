const { describe, it } = require('node:test'); 
const assert = require('node:assert/strict');
const bcrypt = require('bcryptjs');

describe('Pruebas unitarias PlannyPay', () => {
  it('Hashea y compara bien la contraseña', async () => {
    const hash = await bcrypt.hash('Clave123', 10);
    assert.equal(await bcrypt.compare('Clave123', hash), true);
  });

  it('Valida datos de transacción con usuario', () => {
    const tx = { usuario: 'juan@correo.com', monto: 50000, tipo: 'gasto' };
    assert.ok(tx.usuario);
    assert.ok(tx.monto > 0);
  });
});