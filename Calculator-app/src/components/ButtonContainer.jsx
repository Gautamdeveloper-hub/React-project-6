import React from "react";
import Style from "./ButtonContainer.module.css";
const ButtonContainer = () => {
  const buttonName = [
    "C",
    "1",
    "2",
    "3",
    "+",
    "4",
    "5",
    "6",
    "-",
    "7",
    "8",
    "9",
    "*",
    "/",
    "=",
    "0",
    ".",
  ];
  return (
    <div>
      <div className={Style.buttonContainer}>
        {buttonName.map((buttonName) => (
          <button className={Style.button}> {buttonName} </button>
        ))}
      </div>
    </div>
  );
};

export default ButtonContainer;
