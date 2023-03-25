"use client";

import { ThreeDotMenu } from "@/app/components";
import { useState } from "react";

export const Menu = (): JSX.Element => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <ThreeDotMenu onOpen={() => setMenuOpen(true)} open={menuOpen}>
      <MenuBox onMouseLeave={() => setMenuOpen(false)}>
        <FlatButton
          icon={<MdDriveFileRenameOutline />}
          onClick={async () => {
            const name = window.prompt("List name?");

            if (!name) {
              setMenuOpen(false);
              return;
            }

            await wordListUpdater.update(list.id, {
              name,
            });
            setMenuOpen(false);
            onRename?.();
          }}
        >
          Rename
        </FlatButton>
        <FlatButton
          icon={<DeleteIcon />}
          onClick={() => {
            setMenuOpen(false);
            setDeletingWords(true);
          }}
        >
          Delete words
        </FlatButton>
        <FlatButton
          icon={<DeleteIcon />}
          onClick={async () => {
            if (!window.confirm("Are you sure to delete this list?")) {
              setMenuOpen(false);
              return;
            }

            await wordListRepository.delete(list.id);
            setMenuOpen(false);
            router.push("/list");
          }}
          theme="dangerous"
        >
          Delete list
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
