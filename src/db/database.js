import { open } from '@op-engineering/op-sqlite';

const db = open({
  name: 'notes.db',
  location: 'default',
});

console.log('Database opened successfully');

db.executeSync(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY NOT NULL,
    title TEXT,
    content TEXT,
    created_at TEXT,
    updated_at TEXT
  );
`);

export const DataBase = {
  addNote: (id, title, content) => {
    const now = new Date().toISOString();
    try {
      db.executeSync(
        'INSERT INTO notes (id, title, content, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
        [id, title, content, now, now],
      );
      console.log('Note added successfully');
      return true;
    } catch (error) {
      console.log('Error adding note:', error);
      return false;
    }
  },

  getAllNotes: () => {
    const result = db.executeSync(
      'SELECT * FROM notes ORDER BY updated_at DESC',
    );
    return result.rows || [];
  },

  getNoteById: id => {
    const result = db.executeSync('SELECT * FROM notes WHERE id = ?', [id]);
    return result.rows?.[0] || null;
  },

  updateNote: (id, title, content) => {
    const now = new Date().toISOString();
    try {
      db.executeSync(
        'UPDATE notes SET title = ?, content = ?, updated_at = ? WHERE id = ?',
        [title, content, now, id],
      );
      console.log(`Note updated (ID: ${id})`);
      return true;
    } catch (error) {
      console.log('updating note:', error);
      return false;
    }
  },

  deleteNote: id => {
    try {
      db.executeSync('DELETE FROM notes WHERE id = ?', [id]);
      console.log(`Note deleted (ID: ${id})`);
      return true;
    } catch (error) {
      console.log('Error deleting note:', error);
      return false;
    }
  },
};

export default DataBase;
