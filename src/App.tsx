import { useState } from "react";
import { ImageHeader } from "./components/ImageHeader";
import { Input } from "./components/Input";
import { Button } from "./components/Button";
import { ItemList } from "./components/ItemList";

type Item = {
  id: number;
  text: string;
};

function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [inputValue, setinputValue] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    setItems((prev) => [...prev, { id: Date.now(), text: inputValue }]);
    setinputValue("");
  };



  return (
    <>
      <div className="h-[100vh] flex flex-col justify-center items-center">
        <ImageHeader />
        <div className="w-[350px]">
          <form className="mb-5" onSubmit={handleSubmit}>
            <Input
              inputValue={inputValue}
              setinputValue={setinputValue}
              type={"text"}
            />

            <Button className="bg-gray-700 w-full p-2">Add</Button>
          </form>
          <div className="bg-amber-100 h-52 overflow-y-auto p-2">
           <ItemList items={items} setItems={setItems}/>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
