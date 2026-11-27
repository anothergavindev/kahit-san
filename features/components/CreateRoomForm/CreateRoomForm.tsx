"use client";

import Image from "next/image";
import Button from "@/components/ui/Button/Button";
import HintText from "@/components/ui/HintText/HintText";
import TextField from "@/components/ui/Input/TextField";
import Label from "@/components/ui/Label/Label";

function CreateRoomForm() {
  return (
    <div className="flex flex-col gap-6 pt-8">
      <div className="flex flex-col gap-2">
        <Label htmlFor="room-name" text="Room name" />
        <TextField
          id="room-name"
          icon={
            <Image src="/icons/utensils.svg" alt="" width={16} height={16} />
          }
          placeholder="e.g. Lunch crew"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="display-name" text="Your display name" />
        <TextField
          id="display-name"
          icon={<Image src="/icons/user.svg" alt="" width={16} height={16} />}
          placeholder="e.g. Sam"
        />
        <HintText
          align="left"
          text="This is how your friends will see you in the room."
        />
      </div>

      <div className="flex flex-col gap-3 pt-4">
        <Button
          icon={
            <Image src="/icons/arrow-right.svg" alt="" width={16} height={16} />
          }
          onClick={() => {}}
          label="Create a Room"
        />
        <HintText text="You’ll get a unique code and invite link to share." />
      </div>

      <div className="pt-4">
        <HintText
          icon={<Image src="/icons/lock.svg" alt="" width={16} height={16} />}
          text="Just you and the people you invite."
        />
      </div>
    </div>
  );
}

export default CreateRoomForm;
