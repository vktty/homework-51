import {
    SlNote,
    SlSettings,
    SlQuestion,
    SlList,
    SlFlag,
    SlFolderAlt
} from "react-icons/sl";
import type { MenuProps } from 'antd';
import { Menu } from 'antd';

type MenuItem = Required<MenuProps>['items'][number];

const items: MenuItem[] = [
    { key: '1', icon: <SlNote />, label: 'Dashboard' },
    { key: '2', icon: <SlFlag />, label: 'Vital task' },
    { key: '3', icon: <SlFolderAlt />, label: 'My Task' },
    { key: '4', icon: <SlList />, label: 'Task Caregories' },
    { key: '5', icon: <SlSettings />, label: 'Settings' },
    { key: '6', icon: <SlQuestion />, label: 'Help' },
];

export const Navigation = () => {
    return (
        <div style={{ width: 256, marginLeft: '10px' }}>
            <Menu
                items={items}
                style={{ borderRadius: '6px' }}
            />
        </div >
    );
};
