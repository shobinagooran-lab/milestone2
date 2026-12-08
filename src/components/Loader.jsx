import React from "react";
export default function Loader({ message = "Loading products..." }) {
  return <div className="state-box" role="status"><span className="spinner" /><p>{message}</p></div>;
}