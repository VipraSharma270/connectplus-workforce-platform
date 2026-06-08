/**
 * Create a single login user. Run from backend:
 *   node scripts/create-login-user.js
 * Or with custom values:
 *   node scripts/create-login-user.js admin@employee.com Welcome@123 "Admin User" admin
 */

import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '..', '.env') });

const [email = 'admin@employee.com', password = 'Welcome@123', fullName = 'Admin User', role = 'admin'] =
  process.argv.slice(2);

async function run() {
  const { createUserAsAdmin, updatePassword } = await import('../src/services/authService.js');
  const { query } = await import('../src/config/database.js');
  const pool = (await import('../src/config/database.js')).default;

  try {
    const { rows } = await query('SELECT id FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1', [email]);
    if (rows.length) {
      await updatePassword(rows[0].id, password);
      await query('DELETE FROM user_roles WHERE user_id = $1', [rows[0].id]);
      await query('INSERT INTO user_roles (user_id, role) VALUES ($1, $2)', [rows[0].id, role]);
      console.log('Updated existing user:', email);
    } else {
      await createUserAsAdmin(email, password, fullName, { role });
      console.log('Created user:', email);
    }
    console.log('  Email:   ', email);
    console.log('  Password:', password);
    console.log('  Role:    ', role);
  } catch (err) {
    console.error('Failed:', err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

run();
