"use client";

import { Typography } from "antd";
import AvatarGroup from "@/components/ui/AvatarGroup/AvatarGroup";
import Card from "@/components/ui/Card/Card";

function RoomIntroCard() {
  const { Title, Text } = Typography;

  return (
    <Card>
      <div className="flex items-start justify-between">
        <AvatarGroup initials={["M", "L", "N"]} />
        <span className="text-4xl" role="img" aria-label="Spaghetti">
          🍝
        </span>
      </div>
      <Title level={3} className="mt-8 mb-2 text-2xl font-extrabold">
        One table. Zero “you pick.”
      </Title>
      <Text className="text-base text-[#82766E]">
        Your own little corner of the dinner debate.
      </Text>
    </Card>
  );
}

export default RoomIntroCard;
