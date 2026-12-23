import Icon from './Icon';

export default function PersonForm({ values, editing, busy, onChange, onSubmit, onCancel }) {
  return <section className="panel form-panel" aria-labelledby="form-title">
    <div className="panel-heading">
      <span className="section-icon"><Icon name={editing ? 'edit' : 'user'} size={21}/></span>
      <div><h2 id="form-title">{editing ? 'Edit person' : 'Add a person'}</h2><p>{editing ? 'Update the details for the selected person.' : 'Enter the details below to add someone to the directory.'}</p></div>
    </div>
    <form onSubmit={onSubmit}>
      <div className="form-grid">
        <label>First name<input className="form-control" name="firstName" value={values.firstName} onChange={onChange} placeholder="e.g. Jamie" required maxLength={100} disabled={busy}/></label>
        <label>Last name<input className="form-control" name="lastName" value={values.lastName} onChange={onChange} placeholder="e.g. Morgan" required maxLength={100} disabled={busy}/></label>
        <label>Age<input className="form-control" name="age" type="number" min="0" max="150" step="1" value={values.age} onChange={onChange} placeholder="e.g. 28" required disabled={busy}/></label>
      </div>
      <div className="form-actions">
        <button className="btn primary-action" type="submit" disabled={busy}><Icon name={editing ? 'check' : 'plus'}/>{editing ? 'Update person' : 'Add person'}</button>
        {editing && <button className="btn secondary-action" type="button" onClick={onCancel} disabled={busy}><Icon name="close"/>Cancel</button>}
      </div>
    </form>
  </section>;
}
