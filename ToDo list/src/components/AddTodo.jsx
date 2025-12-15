import React from 'react'

const AddTodo = () => {
  return (
    <div>
      <div className="container text-center">
        <div className="row kg-row  "  style={{ width:"60%",margin:"10px auto"}}> 
          <div className="col-6">
            <input type="text" placeholder="Enter Todo here" />
          </div>
          <div className="col-4">
            <input type="date" />
          </div>

          <div className="col-2">
            <button type="button " className="btn btn-primary kg-button">
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddTodo;
