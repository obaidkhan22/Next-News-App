"use client";
import { ErrorProps } from "next/error";
import React from "react";

const error = ({ title }: ErrorProps) => {
  return (
    <div id="error">
      <h1>An error ocurred!</h1>
      <p>title</p>
    </div>
  );
};

export default error;
