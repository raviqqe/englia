"use client";

import { useState } from "react";
import { AddToListModal } from "./AddToListModal";
import {
  AddIcon,
  CloseIcon,
  FlatButton,
  MenuBox,
  Modal,
  ThreeDotMenu,
} from "@/app/components";
import { useSettings } from "@/app/hooks";

export const Menu = (): JSX.Element => {
  const { signedIn } = useSettings();
  const [menuOpen, setMenuOpen] = useState(false);
  const [addToListModalOpen, setAddToListModalOpen] = useState(false);

  return (
    <>
      <ThreeDotMenu onOpen={() => setMenuOpen(true)} open={menuOpen}>
        <MenuBox onMouseLeave={() => setMenuOpen(false)}>
          <FlatButton
            disabled={!signedIn}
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
      {addToListModalOpen && (
        <Modal>
          <AddToListModal onClose={() => setAddToListModalOpen(false)} />
        </Modal>
      )}
    </>
  );
};
