import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

import { apiRequest } from '../api.js';
import TaskForm from '../components/TaskForm.jsx';
import Loader from '../components/Loader.jsx';
import { validateTaskInput } from '/utils/validation.js';

const emptyForm = {
  title: '',
  description: '',
  category: 'škola',
  priority: 'low',
  dueDate: '',
  completed: false,
};

export default function TaskEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadTask() {
      setLoading(true);
      setLoadError('');

      try {
        const data = await apiRequest('/tasks');

        // Ignorování zastaralé odpovědi
        if (cancelled) return;

        const foundTask = data.tasks.find(
          (task) => task.id === id
        );

        if (!foundTask) {
          toast.error('Úkol nebyl nalezen.');
          navigate('/tasks');
          return;
        }

        setForm({
          title: foundTask.title,
          description: foundTask.description || '',
          category: foundTask.category,
          priority: foundTask.priority,
          dueDate: foundTask.dueDate || '',
          completed: foundTask.completed || false,
        });

      } catch (err) {
        if (!cancelled) {
          setLoadError(
            `Nepodařilo se načíst úkol: ${err.message}`
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadTask();

    // Ukončení původního efektu
    return () => {
      cancelled = true;
    };
  }, [id, navigate]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (loading || saving || loadError) return;

    setFormError('');

    const validationMessage = validateTaskInput(form);

    if (validationMessage) {
      setFormError(validationMessage);
      return;
    }

    setSaving(true);

    try {
      await apiRequest(`/tasks/${id}`, {
        method: 'PUT',
        body: JSON.stringify(form),
      });

      toast.success('Úkol byl upraven.');
      navigate('/tasks');

    } catch (err) {
      toast.error(
        `Nepodařilo se upravit úkol: ${err.message}`
      );

    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <Loader text="Načítám úkol..." />;
  }

  if (loadError) {
    return (
      <section>
        <div className="alert error">
          {loadError}
        </div>

        <button onClick={() => navigate('/tasks')}>
          Zpět na seznam úkolů
        </button>
      </section>
    );
  }

  return (
    <section>
      <div className="page-heading">
        <div>
          <h1>Upravení úkolu</h1>
          <p className="muted">
            Stránka pro editaci úkolu.
          </p>
        </div>
      </div>

      <TaskForm
        form={form}
        setForm={setForm}
        editingId={id}
        saving={saving}
        formError={formError}
        onSubmit={handleSubmit}
        onCancelEdit={() => navigate('/tasks')}
      />
    </section>
  );
}