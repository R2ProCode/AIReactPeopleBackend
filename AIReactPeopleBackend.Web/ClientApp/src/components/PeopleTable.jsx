import Icon from './Icon';

export default function PeopleTable({ people, selected, loading, busy, onToggle, onCheckAll, onUncheckAll, onDeleteAll, onEdit, onDelete }) {
  return <section className="panel table-panel" aria-labelledby="table-title">
    <div className="table-heading">
      <div className="panel-heading">
        <span className="section-icon"><Icon name="list" size={21}/></span>
        <div><h2 id="table-title">People directory <span className="count-badge">{people.length}</span></h2><p>View and manage people in your directory.</p></div>
      </div>
    </div>
    <div className="table-responsive">
      <table className="people-table">
        <thead><tr>
          <th scope="col"><div className="selection-actions">
            <button className="mini-btn" onClick={onCheckAll} disabled={busy || loading || !people.length}>Check all</button>
            <button className="mini-btn" onClick={onUncheckAll} disabled={busy || loading || !selected.size}>Uncheck all</button>
            <button className="mini-btn danger-btn" onClick={onDeleteAll} disabled={busy || loading || !selected.size}>Del all</button>
          </div></th>
          <th scope="col">First name</th><th scope="col">Last name</th><th scope="col">Age</th><th scope="col">Edit / Delete</th>
        </tr></thead>
        <tbody>
          {loading ? <tr><td colSpan="5"><div className="table-state" role="status"><span className="spinner-border spinner-border-sm"/> Loading people…</div></td></tr>
          : people.length === 0 ? <tr><td colSpan="5"><div className="table-state"><span className="empty-icon"><Icon name="people" size={25}/></span><strong>No people yet</strong><span>Add a person using the form above.</span></div></td></tr>
          : people.map(person => <tr key={person.id} className={selected.has(person.id) ? 'selected-row' : ''}>
            <td><input type="checkbox" className="form-check-input" aria-label={`Select ${person.firstName} ${person.lastName}`} checked={selected.has(person.id)} onChange={() => onToggle(person.id)} disabled={busy}/></td>
            <td className="name-cell">{person.firstName}</td><td>{person.lastName}</td><td>{person.age}</td>
            <td><div className="row-actions"><button className="mini-btn" onClick={() => onEdit(person)} disabled={busy}><Icon name="edit" size={14}/> Edit</button><button className="mini-btn danger-btn" onClick={() => onDelete(person.id)} disabled={busy}><Icon name="trash" size={14}/> Del</button></div></td>
          </tr>)}
        </tbody>
      </table>
    </div>
    <div className="table-footer">{selected.size} selected <span>·</span> {people.length} total</div>
  </section>;
}
