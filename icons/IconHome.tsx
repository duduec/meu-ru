import React from "react";
import Svg, { Path } from "react-native-svg";

export const IconHome = ({ isSelected }: { isSelected: boolean }) => {
  return (
    <Svg width="29" height="30" viewBox="0 0 29 30" fill="none">
      <Path
        d="M4.09102 26.6667H9.39405V16.6667H20.0001V26.6667H25.3031V11.6667L14.6971 4.16667L4.09102 11.6667V26.6667ZM0.555664 30V10L14.6971 0L28.8385 10V30H16.4648V20H12.9294V30H0.555664Z"
        fill={isSelected ? "#FFA62B" : "#F3F3F3"}
      />
    </Svg>
  );
};
