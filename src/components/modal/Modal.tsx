import { Modal } from 'antd'
import { ExclamationCircleFilled } from '@ant-design/icons'
import { useEffect, useState } from 'react';
import { useIdleTimer } from 'react-idle-timer';

export const ModalComponent = () => {
    const { confirm } = Modal;
    const [isModalOpen, setIsModalOpen] = useState(false);

    const onIdle = () => {
        return (
            setIsModalOpen(true)
        )
    };

    useIdleTimer({
        timeout: 10 * 500,
        onIdle: onIdle,
    })

    useEffect(() => {
        if (isModalOpen) {
            confirm({
                title: 'Are you still here?',
                icon: <ExclamationCircleFilled />,
                content: 'If you are still here, please click \'OK\' to continue.',
                onOk() {
                    setIsModalOpen(false);
                },
                onCancel() {
                    setIsModalOpen(false);
                },
            });
        }
    }, [isModalOpen])
    return (
        null
    )
}