import { type JSX, useState } from "react";
import { AddToListModal } from "./AddToListModal.js";
import { FlatButton } from "~/app/components/FlatButton.js";
import { MenuBox } from "~/app/components/MenuBox.js";
import { Modal } from "~/app/components/Modal.js";
import { ThreeDotMenu } from "~/app/components/ThreeDotMenu.js";
import { AddIcon } from "~/app/components/icons/AddIcon.js";
import { CloseIcon } from "~/app/components/icons/CloseIcon.js";
import { useSettings } from "~/app/hooks/settings.js";
import { PreviewFlatButton } from "~/app/components/PreviewFlatButton.js";

interface Props {
  onPreviewChange: (preview: boolean) => void;
  preview: boolean;
}

export const Menu = ({ onPreviewChange, preview }: Props): JSX.Element => {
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
          <PreviewFlatButton preview={preview} onChange={onPreviewChange} />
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
