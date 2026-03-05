import {
    HiBars4,
    HiHome,
    HiMiniGlobeEuropeAfrica,
    HiOutlineEquals 
} from "react-icons/hi2";
import { Layout, Menu } from 'antd';
import { volcano } from '@ant-design/colors'


const { Header } = Layout;

const headerStyle = {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    backgroundColor: volcano[5]
};

const items = [
    {
        label: 'Profile',
        key: 'profile',
        icon: <HiHome  />,
    },
    {
        label: 'Menu',
        key: 'menu',
        icon: <HiBars4 />,
    },
    {
        label: 'Explore',
        key: 'explore',
        icon: <HiMiniGlobeEuropeAfrica  />,
    },
];


export const HeaderComponent = () => {
    return (
        <Layout>
            <Header
                style={headerStyle}
            >
                <Menu
                    theme="light"
                    mode="horizontal"
                    items={items}
                    style={{ flex: 1, backgroundColor: volcano[5] }}
                    className='myMenu'
                    overflowedIndicator={<HiOutlineEquals  />}
                    
                />
                
            </Header>
        </Layout>
    );
};