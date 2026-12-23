import { useCallback, useEffect, useState } from 'react';
import Icon from './components/Icon';
import PersonForm from './components/PersonForm';
import PeopleTable from './components/PeopleTable';
import { peopleApi } from './peopleApi';
import './App.css';

const emptyForm = { firstName: '', lastName: '', age: '' };

export default function App() {
  const [people, setPeople] = useState([]);
  const [values, setValues] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [selected, setSelected] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const [loadError, setLoadError] = useState(false);

  const loadPeople = useCallback(async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const response = await peopleApi.getAll();
      setPeople(response.data);
      setSelected(new Set());
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadPeople(); }, [loadPeople]);

  const resetForm = () => { setEditingId(null); setValues(emptyForm); };
  const change = event => setValues(current => ({ ...current, [event.target.name]: event.target.value }));

  const mutate = async (operation, message, afterSuccess) => {
    setBusy(true);
    setNotice(null);
    try {
      await operation();
      afterSuccess?.();
      setNotice({ type: 'success', text: message });
      await loadPeople();
    } catch {
      setNotice({ type: 'danger', text: 'The operation could not be completed. Please try again.' });
    } finally {
      setBusy(false);
    }
  };

  const submit = event => {
    event.preventDefault();
    const person = { firstName: values.firstName.trim(), lastName: values.lastName.trim(), age: Number(values.age) };
    if (!person.firstName || !person.lastName) {
      setNotice({ type: 'danger', text: 'First and last names are required.' });
      return;
    }
    const editing = editingId !== null;
    mutate(() => editing ? peopleApi.edit(editingId, person) : peopleApi.add(person), editing ? 'Person updated.' : 'Person added.', resetForm);
  };

  const edit = person => {
    setEditingId(person.id);
    setValues({ firstName: person.firstName, lastName: person.lastName, age: String(person.age) });
    setNotice(null);
    document.getElementById('person-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    document.querySelector('[name="firstName"]')?.focus({ preventScroll: true });
  };

  const remove = id => {
    if (!window.confirm('Delete this person?')) return;
    mutate(() => peopleApi.delete(id), 'Person deleted.', () => { if (editingId === id) resetForm(); });
  };

  const removeSelected = () => {
    const ids = [...selected];
    if (!ids.length || !window.confirm(`Delete ${ids.length} selected ${ids.length === 1 ? 'person' : 'people'}?`)) return;
    mutate(() => peopleApi.deleteAll(ids), 'Selected people deleted.', () => { if (selected.has(editingId)) resetForm(); });
  };

  const toggle = id => setSelected(current => {
    const next = new Set(current);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return <div className="app-shell">
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand"><span className="brand-mark"><Icon name="people" size={23}/></span><span>People<span className="brand-light">Hub</span></span></div>
        <span className="top-divider"/><span className="top-context">Workspace</span>
        <span className="top-right"><Icon name="grid" size={16}/> Directory</span>
      </div>
    </header>
    <main className="workspace">
      <div className="page-intro">
        <div className="eyebrow"><span/> WORKSPACE / DIRECTORY</div>
        <h1>People management</h1>
        <p>Maintain your people directory in one place.</p>
      </div>
      {notice && <div className={`alert alert-${notice.type} notice`} role="status">{notice.text}</div>}
      <div id="person-form">
        <PersonForm values={values} editing={editingId !== null} busy={busy} onChange={change} onSubmit={submit} onCancel={resetForm}/>
      </div>
      {loadError && <div className="alert alert-danger notice" role="alert">Could not load people. Check the API and database connection. <button className="btn btn-sm btn-outline-danger ms-2" onClick={loadPeople}>Retry</button></div>}
      <PeopleTable people={people} selected={selected} loading={loading} busy={busy || loadError} onToggle={toggle}
        onCheckAll={() => setSelected(new Set(people.map(p => p.id)))} onUncheckAll={() => setSelected(new Set())}
        onDeleteAll={removeSelected} onEdit={edit} onDelete={remove}/>
    </main>
  </div>;
}
