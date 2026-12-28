import { useEffect, useState, useCallback } from 'react';
import StudentForm from './components/StudentForm.jsx';
import StudentList from './components/StudentList.jsx';
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from './services/studentService.js';

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadStudents = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(data);
      setError('');
    } catch (err) {
      setError(err.message || 'Unable to fetch students.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStudents();
  }, [loadStudents]);

  async function handleSaveStudent(payload) {
    setSubmitting(true);
    setMessage('');
    setError('');
    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, payload);
        setMessage('Student updated');
        setEditingStudent(null);
      } else {
        await createStudent(payload);
        setMessage('Student added');
      }
      await loadStudents();
      return true;
    } catch (err) {
      setError(err.message || 'Failed to save student.');
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteStudent(id) {
    setMessage('');
    setError('');
    try {
      await deleteStudent(id);
      if (editingStudent?._id === id) {
        setEditingStudent(null);
      }
      setMessage('Student deleted');
      await loadStudents();
    } catch (err) {
      setError(err.message || 'Failed to delete student.');
    }
  }

  return (
    <main className="container">
      <header className="page-header">
        <h1>Student Management System</h1>
        <p>FSD Workshop-I (25VA351) — MERN Stack, Docker &amp; Render</p>
      </header>

      <section className="card">
        <h2>{editingStudent ? 'Edit Student' : 'Add Student'}</h2>
        <StudentForm
          onSubmit={handleSaveStudent}
          editingStudent={editingStudent}
          onCancelEdit={() => setEditingStudent(null)}
          submitting={submitting}
        />
        {message && <p className="alert alert-success">{message}</p>}
        {error && <p className="alert alert-error">{error}</p>}
      </section>

      <section className="card">
        <div className="section-head">
          <h2>Students ({students.length})</h2>
          <button type="button" className="btn btn-secondary btn-sm" onClick={loadStudents}>
            Refresh
          </button>
        </div>
        <StudentList
          students={students}
          onEdit={setEditingStudent}
          onDelete={handleDeleteStudent}
          loading={loading}
        />
      </section>
    </main>
  );
}

export default App;
