import { ThreeDots } from "react-loader-spinner";

function Loading({
  width = "75",
  heigth = "25",
  color = "rgb(var(--color-secondary-0)",
  radius = 9,
}) {
  return (
    <ThreeDots
      width={width}
      height={heigth}
      radius={radius}
      color={color}
      wrapperStyle={{
        display: "flex",
        justifyContent: "center",
      }}
      visible={true}
    />
  );
}

export default Loading;
