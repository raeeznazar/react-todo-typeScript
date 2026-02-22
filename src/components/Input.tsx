type Input = {
type: "text" | "checkbox" | "color"
  inputValue: string;
  setinputValue: React.Dispatch<React.SetStateAction<string>>;
};
export const Input = ({ inputValue, setinputValue,type }: Input) => {
  return (
    <input
      type={type}
      value={inputValue}
      onChange={(e) => setinputValue(e.target.value)}
      className="w-full p-2 mb-4 rounded-md border border-gray-400focus:outline-none focus:ring-2 focus:ring-amber-400"
    />
  );
};
