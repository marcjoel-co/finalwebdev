import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { pool, transaction } from '../config/db.js';
import { assignExistingTasksToUser } from '../services/assignment-service.js';
import { syncUserClearance } from '../services/clearance-service.js';

const defaultPasswordHash = await bcrypt.hash('password123', 10);
const executivePasswordHash = await bcrypt.hash('executive123', 10);

const sections = [
  [1, 'BSCS 2-A', 2],
  [2, 'BSCS 2-B', 2]
];

const users = [
  {
    studentId: null,
    fullName: 'System Administrator',
    email: 'admin@syncclear.com',
    password: defaultPasswordHash,
    role: 'admin',
    sectionId: null
  },
  {
    studentId: 'EXEC-001',
    fullName: 'Default Executive',
    email: 'executive@syncclear.local',
    password: executivePasswordHash,
    role: 'executive',
    sectionId: null
  },
  {
    studentId: 'REP-001',
    fullName: 'Juan Dela Cruz',
    email: 'rep1@syncclear.com',
    password: defaultPasswordHash,
    role: 'representative',
    sectionId: 1
  },
  {
    studentId: '2026-0001',
    fullName: 'Liam Bautista',
    email: 'student1@syncclear.com',
    password: defaultPasswordHash,
    role: 'student',
    sectionId: 1
  },
  {
    studentId: '2026-0002',
    fullName: 'Sofia Aquino',
    email: 'student2@syncclear.com',
    password: defaultPasswordHash,
    role: 'student',
    sectionId: 2
  }
];

await transaction(async (db) => {
  // Clean up previous demo seed rows (do not touch non-demo users).
  await db.execute('DELETE FROM representatives');
  await db.execute(
    `DELETE FROM users
     WHERE email LIKE '%@syncclear.com'
        OR email LIKE '%@syncclear.local'
        OR email = 'student@test.com'`
  );

  // Ensure section names are unique for this seed run.
  const sectionNames = sections.map(([, name]) => name);
  const placeholders = sectionNames.map(() => '?').join(', ');
  const [conflicts] = await db.execute(
    `SELECT id
     FROM sections
     WHERE section_name IN (${placeholders})
       AND id NOT IN (${sections.map(() => '?').join(', ')})`,
    [...sectionNames, ...sections.map(([id]) => id)]
  );

  for (const conflict of conflicts) {
    await db.execute('UPDATE users SET section_id = NULL WHERE section_id = ?', [conflict.id]);
    await db.execute('DELETE FROM requirement_section_scopes WHERE section_id = ?', [conflict.id]);
    await db.execute('DELETE FROM representatives WHERE section_id = ?', [conflict.id]);
    await db.execute('DELETE FROM sections WHERE id = ?', [conflict.id]);
  }

  for (const [id, name, yearLevel] of sections) {
    await db.execute(
      `INSERT INTO sections (id, section_name, year_level)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE section_name = VALUES(section_name), year_level = VALUES(year_level)`,
      [id, name, yearLevel]
    );
  }

  for (const user of users) {
    await db.execute(
      `INSERT INTO users (student_id, full_name, email, password, role, section_id)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         student_id = VALUES(student_id),
         full_name = VALUES(full_name),
         password = VALUES(password),
         role = VALUES(role),
         section_id = VALUES(section_id)`,
      [user.studentId, user.fullName, user.email, user.password, user.role, user.sectionId]
    );

    const [[savedUser]] = await db.execute('SELECT id, role, section_id FROM users WHERE email = ?', [user.email]);
    if (!savedUser) continue;

    if (savedUser.role === 'representative') {
      await db.execute("UPDATE users SET role = 'student' WHERE section_id = ? AND role IN ('rep', 'representative') AND id <> ?", [
        savedUser.section_id,
        savedUser.id
      ]);
      await db.execute('DELETE FROM representatives WHERE user_id = ? OR section_id = ?', [savedUser.id, savedUser.section_id]);
      await db.execute('INSERT INTO representatives (user_id, section_id) VALUES (?, ?)', [savedUser.id, savedUser.section_id]);
    }

    // Executives/admins are not treated as students and don't get student task assignments.
    if (savedUser.section_id && savedUser.role === 'student') {
      await assignExistingTasksToUser(db, savedUser.id, savedUser.section_id);
      await syncUserClearance(db, savedUser.id);
    }
  }
});

await pool.end();

console.log('Demo accounts are ready.');
console.log('Executive: executive@syncclear.local / executive123');
console.log('Admin: admin@syncclear.com / password123');
console.log('Representative: rep1@syncclear.com / password123');
console.log('Students: student1@syncclear.com, student2@syncclear.com / password123');
