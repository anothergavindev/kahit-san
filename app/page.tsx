"use client";

import Nav from "@/components/ui/Nav/Nav";
import HeaderText from "@/components/ui/HeaderText/HeaderText";
import MealPicker from "@/features/meal-picker/components/MealPicker";
import { Typography } from "antd";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button/Button";
import TextField from "@/components/ui/Input/TextField";
import Divider from "@/components/ui/Divider/Divider";
import Footer from "@/components/ui/Footer/Footer";

export default function Home() {
  const { Text } = Typography;
  const router = useRouter();

  return (
    <>
      <Nav />
      <div className="flex flex-1 flex-col gap-4 bg-[#f8f6f1] p-6 pt-0 font-sans">
        <HeaderText
          header="What are we eating today?"
          subHeader="Let the wheel decide."
        />
        <MealPicker showSpinButton={false} />

        <Text className="flex items-center justify-center gap-2 pt-4 font-inter text-xs text-[#82766E]">
          <Image src="/icons/sparkles.svg" alt="" width={16} height={16} />
          Less debating. More eating.
        </Text>

        <Button
          icon={<Image src="/icons/plus.svg" alt="" width={16} height={16} />}
          onClick={() => router.push("/create-room")}
          label="Create a room"
        />

        <div className="flex gap-2">
          <TextField
            icon={<Image src="/icons/hash.svg" alt="" width={16} height={16} />}
            placeholder="Room code"
            value=""
            onChange={() => {}}
          />
          <Button type="outline" onClick={() => {}} label="Join a room" />
        </div>

        <Text className="flex items-center justify-center gap-2 pt-4 font-inter text-xs text-[#82766E]">
          No sign-up. Just good company.
        </Text>
      </div>

      <Divider />
      <Footer />
    </>
  );
}
