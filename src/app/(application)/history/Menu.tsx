"use client";

import { CloseIcon, FlatButton, MenuBox, ThreeDotMenu } from "@/app/components";
import { useState } from "react";
import { MdDriveFileRenameOutline } from "react-icons/md";

export const Menu = (): JSX.Element => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <ThreeDotMenu onOpen={() => setMenuOpen(true)} open={menuOpen}>
      <MenuBox onMouseLeave={() => setMenuOpen(false)}>
        <FlatButton
          icon={<MdDriveFileRenameOutline />}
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
