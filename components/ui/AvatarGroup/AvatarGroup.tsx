import Avatar from "@/components/ui/Avatar/Avatar";

const PALETTE = ["#E39B83", "#C2B8E0", "#EACB73"];

interface AvatarGroupProps {
  initials: string[];
}

function AvatarGroup({ initials }: AvatarGroupProps) {
  return (
    <div className="flex -space-x-3">
      {initials.map((initial, index) => (
        <Avatar
          key={index}
          initial={initial}
          color={PALETTE[index % PALETTE.length]}
        />
      ))}
      <Avatar variant="add" />
    </div>
  );
}

export default AvatarGroup;
