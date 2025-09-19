import React, { useEffect, useState } from 'react';
import { Row, Col, Spin, message } from 'antd';
import UserCardAnt from './components/UserCardAnt.js';
import EditUserModal from './components/EditUserModal.js';
import 'antd/dist/reset.css';
import './App.css';
const apiConstStatus ={
  initial : "INTIAL",
  success : "SUCCESS",
  in_progress : "IN_PROGRESS",
}
export default function App(){
  const [status, setStatus] = useState(apiConstStatus.initial);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setStatus(apiConstStatus.in_progress)
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error('Failed to fetch users');
        const data = await res.json();
        setStatus(apiConstStatus.success)
        if (mounted) setUsers(data);
      } catch (err) {
        message.error('Error fetching users: ' + (err.message || err));
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  const openEdit = (user) => { setEditingUser(user); setIsModalOpen(true); };
  const closeModal = () => { setIsModalOpen(false); setEditingUser(null); };

  const handleSave = (values) => {
    // values = { name, username, email, phone, website, companyName, city }
    setUsers(prev => prev.map(u => u.id === editingUser.id ? {
      ...u,
      name: values.name,
      username: values.username,
      email: values.email,
      phone: values.phone,
      website: values.website,
      company: { ...u.company, name: values.companyName },
      address: { ...u.address, city: values.city }
    } : u));
    message.success('User updated');
    closeModal();
  };

  const handleDelete = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    message.success('User deleted');
  };

  const renderLoading = () => (
    <div className="loader-container">
      <Spin size="large" tip="Loading..." />
    </div>
  );
  
  const renderSuccessPage = () => (
    <div className="app-container">
      <h1 className="app-title">Employee Directory (Advanced)</h1>
      <Row gutter={[16, 16]}>
        {users.map(user => (
          <Col key={user.id} xs={24} sm={12} md={8} lg={6}>
            <UserCardAnt user={user} onEdit={() => openEdit(user)} onDelete={() => handleDelete(user.id)} />
          </Col>
        ))}
      </Row>

      <EditUserModal
        open={isModalOpen}
        user={editingUser}
        onCancel={closeModal}
        onSave={handleSave}
      />
    </div>
  );
  
  if (loading || status === apiConstStatus.in_progress) return renderLoading();
  if (status === apiConstStatus.initial) return null;
  return renderSuccessPage();
  
}
