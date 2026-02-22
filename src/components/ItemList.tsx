import { Button } from "./Button";
type Item = {
  id: number;
  text: string;
};

type ItemList = {
  items:Item[]
  setItems: React.Dispatch<React.SetStateAction<Item[]>>;
};


export const ItemList = ({ items, setItems }:ItemList) => {
  const handleDelete = (val: string) => {
    setItems((prev) => prev.filter((data) => data.text !== val));
  };
  return (
    <>
      {items.map((data) => (
        <div
          key={data.id}
          className="flex justify-between items-center  rounded-sm shadow-2xl mr-1  border-2 border-slate-600 pl-2 mb-2"
        >
          <p className="text-amber-950">{data.text}</p>

          <Button className="p-2" onClick={() => handleDelete(data.text)}>
            <img
              src="src\assets\icons8-delete.svg"
              alt=""
              className="w-5 h-5"
            />
          </Button>
        </div>
      ))}
    </>
  );
};
