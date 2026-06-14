import { CirclePlus } from "lucide-react";

interface ButtonProps {
  onClick: () => void;
}

export function Button({ onClick }: ButtonProps) {
  return (
    <button
      className="flex rounded-lg items-center gap-2 h-14 justify-center font-bold text-sm bg-blue-dark px-4 text-white aspect-square sm:aspect-auto"
      onClick={onClick}
    >
      <span className="hidden sm:block">Criar</span>
      <CirclePlus
        height={16}
        width={16}
        strokeWidth={2.5}
        className="translate-y-px"
      />
    </button>
  );
}
