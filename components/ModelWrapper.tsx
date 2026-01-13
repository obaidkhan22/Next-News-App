"use client";

import { ReactNode } from "react";
import { useRouter } from "next/navigation";
const ModelWrapper = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  return (
    <div className="modal-backdrop" onClick={router.back}>
      {children}
    </div>
  );
};

export default ModelWrapper;
