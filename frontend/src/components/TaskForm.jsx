import React from 'react';

export default function TaskForm({
  form,
  setForm,
  editingId,
  saving,
  formError,
  onSubmit,
  onCancelEdit,
}) {
  function updateField(field, value) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  return (
    <form className="card task-form" onSubmit={onSubmit} noValidate>
      <h2>{editingId ? 'Upravit úkol' : 'Vytvořit úkol'}</h2>

      {formError && <div className="alert error">{formError}</div>}

      <label>Název*</label>
      <input
        value={form.title}
        onChange={(event) =>
          updateField('title', event.target.value)
        }
        placeholder="Např. Připravit testovací scénáře"
      />

      <label>Popis</label>
      <textarea
        value={form.description}
        onChange={(event) =>
          updateField('description', event.target.value)
        }
        placeholder="Volitelný popis úkolu"
      />

      <div className="form-row">
        <div>
          <label>Kategorie</label>
          <select
            value={form.category}
            onChange={(event) =>
              updateField('category', event.target.value)
            }
          >
            <option value="škola">Škola</option>
            <option value="práce">Práce</option>
            <option value="osobní">Osobní</option>
            <option value="ostatní">Ostatní</option>
          </select>
        </div>

        <div>
          <label>Priorita</label>
          <select
            value={form.priority}
            onChange={(event) =>
              updateField('priority', event.target.value)
            }
          >
            <option value="low">Nízká</option>
            <option value="medium">Střední</option>
            <option value="high">Vysoká</option>
          </select>
        </div>

        <div>
          <label>Termín</label>
          <input
            type="date"
            value={form.dueDate}
            onChange={(event) =>
              updateField('dueDate', event.target.value)
            }
          />
        </div>
      </div>

      <div className="checkbox-field">
        <input
          id="completed"
          type="checkbox"
          checked={form.completed || false}
          onChange={(event) =>
            updateField('completed', event.target.checked)
          }
        />

        <label htmlFor="completed">
          Označit úkol jako splněný (lze změnit i později)
        </label>
      </div>

      <div className="button-row">
        <button className="primary" type="submit" disabled={saving}>
          {saving
            ? 'Ukládám...'
            : editingId
            ? 'Uložit změny'
            : 'Vytvořit úkol'}
        </button>

        <button type="button" onClick={onCancelEdit}>
          Zrušit
        </button>
      </div>
    </form>
  );
}