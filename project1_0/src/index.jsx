import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import MenuContainer from "./MenuContainer";

createRoot(document.querySelector("#container")).render(<MenuContainer />);
