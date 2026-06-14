interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function Input({ value, onChange }: InputProps) {
  return (
    <input
      className="bg-gray-500 w-full h-14 rounded-lg placeholder:text-gray-300 p-4 text-gray-100 border border-gray-700 placeholder:text-base outline-none focus:border-purple focus:ring-1 focus:ring-purple/50 transition-all duration-200"
      placeholder="Adicione uma nova tarefa"
      type="text"
      value={value}
      onChange={onChange}
    />
  );
}
