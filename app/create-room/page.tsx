import BackNav from "@/components/ui/BackNav/BackNav";
import HeaderText from "@/components/ui/HeaderText/HeaderText";
import CreateRoomForm from "@/features/components/CreateRoomForm/CreateRoomForm";
import RoomIntroCard from "@/features/meal-picker/components/RoomIntroCard/RoomIntroCard";

export default function CreateRoomPage() {
  return (
    <>
      <BackNav />
      <div className="flex flex-1 flex-col bg-[#f8f6f1] p-6 pt-0">
        <p className="font-inter text-[10px] leading-3 font-extrabold tracking-[1.6px] text-[#D94C35]">
          GOOD FOOD STARTS HERE
        </p>
        <HeaderText
          header="Make room for something good."
          subHeader="Bring your people. Everyone adds a craving, and the wheel takes it from there."
        />
        <RoomIntroCard />
        <CreateRoomForm />
      </div>
    </>
  );
}
