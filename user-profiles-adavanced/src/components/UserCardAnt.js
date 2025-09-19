import React from 'react';
import { Card, Button, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined } from '@ant-design/icons';

const avatarUrl = username =>`https://api.dicebear.com/9.x/avataaars/svg?seed=${username}&mood=happy`;

export default function UserCardAnt({ user, onEdit, onDelete }){
    return (
        <Card
        hoverable
        cover={<img alt={`${user.username} avatar`} src={avatarUrl(user.username)} style={{height:200, objectFit:'cover'}} />}
        actions={[
            <Button type="text" icon={<EditOutlined />} onClick={onEdit} key="edit">Edit</Button>,
            <Popconfirm title="Delete this user?" onConfirm={onDelete} okText="Yes" cancelText="No" key="del">
            <Button type="text" danger icon={<DeleteOutlined />}>Delete</Button>
            </Popconfirm>
        ]}
        >
        <Card.Meta
            title={user.name}
            description={
            <div style={{marginTop:8, lineHeight:1.5}}>
                <div><strong>@</strong>{user.username}</div>
                <div><a href={`mailto:${user.email}`}>{user.email}</a></div>
                <div>{user.phone}</div>
                <div>{user.company?.name}</div>
                <div style={{color:'#888'}}>{user.address?.city}</div>
            </div>
            }
        />
        </Card>
    );
}
