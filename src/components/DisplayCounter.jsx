import { useSelector } from "react-redux";

const DisplayCounter = () => {
  const { counterVal } = useSelector((state) => state.counter);
  return <p className="lead mb-4">Counter current Value: {counterVal}</p>;
};

export default DisplayCounter;
