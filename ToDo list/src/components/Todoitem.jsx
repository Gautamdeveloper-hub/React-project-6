import React from 'react'
import Style from "./TodoItem.module.css";
const Todoitem = ({ todoName, todoDate }) => {


  return (
    <>
      <div className={`${Style.Container} container `}>
        <div className={`${Style.KgRow} row `}>
          <div className={`${Style.TodoName} col-6 `}>{todoName}</div>

          <div className={`${Style.TodoDate} col-4`}>{todoDate}</div>
          <div className="col-2">
            <button
              type="button"
              className={` ${Style.AgButton} btn btn-danger `}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Todoitem;
