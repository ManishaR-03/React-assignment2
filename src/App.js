import React from 'react';
import { Card, Col, Row } from 'antd';


const App = () => (
  <Row gutter={16} className="row-background">
    <Col span={8}>
      <Card
        title="Manisha"
        variant="borderless"
        className="my-card"
        cover={<img alt="profile" src="https://randomuser.me/api/portraits/women/44.jpg" />}
      >
        Software Developer
      </Card>
    </Col>
    <Col span={8}>
      <Card
        title="Lokesh"
        variant="borderless"
        className="my-card"
        cover={<img alt="profile" src="https://randomuser.me/api/portraits/men/32.jpg" />}
      >
        UI Designer
      </Card>
    </Col>
    <Col span={8}>
      <Card
        title="Isiri"
        variant="borderless"
        className="my-card"
        cover={<img alt="profile" src="https://randomuser.me/api/portraits/women/12.jpg" />}
      >
        Product Manager
      </Card>
    </Col>
  </Row>
);

export default App;