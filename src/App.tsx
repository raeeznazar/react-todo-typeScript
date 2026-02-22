import { useState } from "react";
import { ImageHeader } from "./components/ImageHeader";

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

  const handleDelete = (val: string)=>{
    setItems((prev)=>prev.filter((data)=> data.text !==val))
  }

  return (
    <>
      <div className="h-[100vh] flex flex-col justify-center items-center">
        <ImageHeader />
        <div className="w-[350px]">
          <form className="mb-5" onSubmit={handleSubmit}>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setinputValue(e.target.value)}
              className="  w-full p-2 mb-2 rounded-md border border-gray-400 focus:outline-none  focus:ring-2  focus:ring-amber-400" />
            <button type="submit" className="bg-gray-700 w-full p-2">
              Add
            </button>
          </form>
          <div className="bg-amber-100 h-52 overflow-y-auto p-2">
            {items.map((data) => (
              <div
                key={data.id}
                className="flex justify-between items-center  rounded-sm shadow-2xl mr-1  border-2 border-slate-600 pl-2 mb-2"
              >
                <p className="text-amber-950">{data.text}</p>
                <button className="p-2" onClick={()=>handleDelete(data.text)}>
                  <img
                    src="src\assets\icons8-delete.svg"
                    alt=""
                    className="w-5 h-5"
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
