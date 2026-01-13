import React, { ReactNode } from "react";

const layout = ({
  children,
  model,
}: {
  children: ReactNode;
  model: ReactNode;
}) => {
  return (
    <div>
      {model}
      {children}
    </div>
  );
};

export default layout;
