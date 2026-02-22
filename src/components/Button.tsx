type ButtonType = {
      children: React.ReactNode;
    className:string
    onClick?: ()=>void
}

export const Button = ({ children,className, onClick }:ButtonType) => {
  return (
         <button type="submit" className={className} onClick={onClick}>
              {children}
            </button>
  );
};

