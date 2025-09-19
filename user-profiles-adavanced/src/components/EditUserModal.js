import React, { useEffect } from 'react';
import { Modal, Form, Input } from 'antd';

export default function EditUserModal({ open, user, onCancel, onSave }){
    const [form] = Form.useForm();

    useEffect(() => {
        if (user) {
        form.setFieldsValue({
            name: user.name || '',
            username: user.username || '',
            email: user.email || '',
            phone: user.phone || '',
            website: user.website || '',
            companyName: user.company?.name || '',
            city: user.address?.city || ''
        });
        } else {
        form.resetFields();
        }
    }, [user, form]);

    const onFinish = (values) => {
        onSave(values);
    };

    return (
        <Modal
        title="Edit user"
        open={open}
        onCancel={onCancel}
        okText="Save"
        onOk={() => form.submit()}
        destroyOnClose
        >
        <Form layout="vertical" form={form} onFinish={onFinish}>
            <Form.Item name="name" label="Full Name" rules={[{ required: true, message: 'Please input name' }]}>
            <Input />
            </Form.Item>

            <Form.Item name="username" label="Username" rules={[{ required: true }]}>
            <Input />
            </Form.Item>

            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
            <Input />
            </Form.Item>

            <Form.Item name="phone" label="Phone">
            <Input />
            </Form.Item>

            <Form.Item name="website" label="Website">
            <Input />
            </Form.Item>

            <Form.Item name="companyName" label="Company">
            <Input />
            </Form.Item>

            <Form.Item name="city" label="City">
            <Input />
            </Form.Item>
        </Form>
        </Modal>
    );
}
