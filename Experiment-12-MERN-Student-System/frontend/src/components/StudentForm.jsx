import { useState, useEffect } from 'react';

const initialForm = { rollNo: '', name: '', age: '', branch: '' };

function StudentForm({ onSubmit, editingStudent, onCancelEdit, submitting }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingStudent) {
      setForm({
        rollNo: editingStudent.rollNo || '',
        name: editingStudent.name || '',
        age: String(editingStudent.age ?? ''),
        branch: editingStudent.branch || '',
      });
    } else {
      setForm(initialForm);
    }
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const ok = await onSubmit({
      rollNo: form.rollNo.trim(),
      name: form.name.trim(),
      age: Number(form.age),
      branch: form.branch.trim(),
    });
    if (ok && !editingStudent) {
      setForm(initialForm);
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="rollNo"
        placeholder="Roll No (e.g. CSE301)"
        value={form.rollNo}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="name"
        placeholder="Student Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        type="number"
        name="age"
        placeholder="Age"
        min="1"
        max="120"
        value={form.age}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="branch"
        placeholder="Branch (e.g. ECE)"
        value={form.branch}
        onChange={handleChange}
        required
      />
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting
            ? 'Saving...'
            : editingStudent
              ? 'Update Student'
              : 'Add Student'}
        </button>
        {editingStudent && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
