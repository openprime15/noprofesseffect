import React from "react";
import { createRoot } from "react-dom/client";
import MainBanner from "./MainBanner";
import "semantic-ui-css/semantic.min.css";

createRoot(document.querySelector("#container")).render(
  <div>
    <MainBanner />
  </div>
);
