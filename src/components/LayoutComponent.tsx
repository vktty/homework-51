import { Layout } from "antd"
import { volcano } from '@ant-design/colors'

import { Cards } from "./card";
import { Navigation, HeaderComponent } from "./navigation";

const { Sider } = Layout;

const siderStyle = {
    backgroundColor: volcano[4],
    justifyContent: 'space-between',
};


export const LayoutComponent = () => {
    return (

        <Layout>
            <HeaderComponent />
            <Layout style={siderStyle}>
                <Sider width="250px"
                    style={{ backgroundColor: volcano[4] }}
                    breakpoint="md"
                    collapsedWidth={0}>
                    <Navigation />
                </Sider>
                <Cards />
            </Layout>
        </Layout>

    )
}