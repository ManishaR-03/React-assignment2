// ProfileCard.js
import React from 'react';
import { Card } from 'antd';
const { Meta } = Card;

function ProfileCard({ name, bio, imageUrl }) {
  return (
    <Card
      hoverable
      style={{ width: 240 }}
      cover={<img alt={name} src={imageUrl} />}
    >
      <Meta title={name} description={bio} />
    </Card>
  );
}
export default ProfileCard;