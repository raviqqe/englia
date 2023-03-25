"use client";

import { useState } from "react";
import {
  AddIcon,
  CloseIcon,
  FlatButton,
  MenuBox,
  ThreeDotMenu,
} from "@/app/components";

export const Menu = (): JSX.Element => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <ThreeDotMenu onOpen={() => setMenuOpen(true)} open={menuOpen}>
      <MenuBox onMouseLeave={() => setMenuOpen(false)}>
        <FlatButton
          icon={<AddIcon />}
          onClick={async () => {
            // TODO
          }}
        >
          Add to list
        </FlatButton>
        <FlatButton
          icon={<CloseIcon />}
          onClick={() => setMenuOpen(false)}
          theme="secondary"
        >
          Close
        </FlatButton>
      </MenuBox>
    </ThreeDotMenu>
  );
};
