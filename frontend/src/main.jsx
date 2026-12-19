import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [message, setMessage] = useState('Loading employees...');

  async function loadEmployees() {
    try {
      const response = await fetch('/api/employees');
      if (!response.ok) throw new Error('API request failed');
      setEmployees(await response.json());
      setMessage('');
    } catch {
      setMessage('Could not connect to the API. Please check that the services are running.');
    }
  }

  useEffect(() => { loadEmployees(); }, []);

  async function addEmployee(event) {
    event.preventDefault();
    try {
      const response = await fetch('/api/employees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, role })
      });
      if (!response.ok) throw new Error('Could not add employee');
      setName('');
      setRole('');
      setMessage('Employee added successfully.');
      await loadEmployees();
    } catch {
      setMessage('Unable to add employee. Please try again.');
    }
  }

  return (
    <main className="page">
      <header>
        <p className="eyebrow">GISFY · CLOUD & DEVOPS DEMO</p>
        <h1>Employee Directory</h1>
        <p className="subtitle">A simple full-stack application running with React, Node.js and PostgreSQL.</p>
      </header>
      <section className="panel">
        <h2>Add an employee</h2>
        <form onSubmit={addEmployee}>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Employee name" required />
          <input value={role} onChange={e => setRole(e.target.value)} placeholder="Job role" required />
          <button type="submit">Add employee</button>
        </form>
      </section>
      <section className="panel">
        <div className="list-heading"><h2>Team members</h2><span>{employees.length} employees</span></div>
        {message && <p className="message">{message}</p>}
        <div className="employees">
          {employees.map(employee => (
            <article className="employee" key={employee.id}>
              <div className="avatar">{employee.name.slice(0, 1).toUpperCase()}</div>
              <div><strong>{employee.name}</strong><p>{employee.role}</p></div>
            </article>
          ))}
        </div>
      </section>
      <footer>Deployed as a containerized application · GISFY DevOps project</footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
