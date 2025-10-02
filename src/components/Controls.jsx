import { useRef } from "react";
import { useDispatch } from "react-redux";
import { counterActions } from "../Store/counter";
import { privacyActions } from "../Store/privacy";
const Controls = () => {
  const dispatch = useDispatch();
  const inputElement = useRef();

  const handleIncrement = () => {
    dispatch(counterActions.increment());
  };

  const handleDecrement = () => {
    dispatch(counterActions.decrement());
  };

  const handlePrivacyToggle = () => {
    dispatch(privacyActions.toggle());
  };

  const handleAddition = () => {
    dispatch(
      counterActions.addition({ num: Number(inputElement.current.value) })
    );
    inputElement.current.value = "";
  };

  const handleSubtraction = () => {
    dispatch(
      counterActions.subtraction({ num: Number(inputElement.current.value) })
    );
    inputElement.current.value = "";
  };

  return (
    <>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleIncrement}
        >
          +1
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={handleDecrement}
        >
          -1
        </button>
        <button
          type="button"
          className="btn btn-warning"
          onClick={handlePrivacyToggle}
        >
          Privacy Toggle
        </button>
      </div>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center control-row">
        <input
          type="number"
          placeholder="Enter a number to Add"
          className="number-input"
          ref={inputElement}
        />
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleAddition}
        >
          Add
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={handleSubtraction}
        >
          Subtract
        </button>
      </div>
    </>
  );
};

export default Controls;
