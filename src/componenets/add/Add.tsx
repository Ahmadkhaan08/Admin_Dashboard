import { GridColDef } from "@mui/x-data-grid";
import React from "react";
import "./Add.scss";
type Props = {
  slug: string;
  columns: GridColDef[];
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function Add(props: Props) {
  const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    //Add new item
    //and if using apis
    //axiox.post(`/api/${slug}s`,{})
  }
  return (
    <div className="add">
      <div className="modal">
        <span
          className="close"
          onClick={() => {
            props.setOpen(false);
          }}
        >
          X
        </span>
        <h1>Add New {props.slug}</h1>{" "}
        <form onSubmit={handleSubmit}>
          {props.columns
            .filter((item) => item.field !== "id" && item.field !== "img")
            .map((columns) => (
              <div className="item">
                <label>{columns.headerName}</label>
                <input type={columns.type} placeholder={columns.field} />
              </div>
            ))}
            <button>Send</button>
        </form>
      </div>
    </div>
  );
}
