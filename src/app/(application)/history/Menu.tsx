"use client";

import { useState } from "react";
import {
  AddIcon,
  CancelButton,
  CloseIcon,
  FlatButton,
  MenuBox,
  Modal,
  ThreeDotMenu,
} from "@/app/components";
import { AddToListModal } from "./AddToListModal";

export const Menu = (): JSX.Element => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [addToListModalOpen, setAddToListModalOpen] = useState(false);

  return (
    <>
      <ThreeDotMenu onOpen={() => setMenuOpen(true)} open={menuOpen}>
        <MenuBox onMouseLeave={() => setMenuOpen(false)}>
          <FlatButton
            icon={<AddIcon />}
            onClick={() => setAddToListModalOpen(true)}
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
      <Modal>
        {addToListModalOpen && (
          <AddToListModal onClose={() => setAddToListModalOpen(false)} />
        )}
      </Modal>
    </>
  );
};
