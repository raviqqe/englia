import { OpenGraphWordDefinition } from "@/app/components/OpenGraphWordDefinition.jsx";
import { ImageResponse } from "@vercel/og";
import styles from "./route.module.scss";

export const GET = async (request: Request) => {
  const { word } = request.params;

  return new ImageResponse(
    <OpenGraphWordDefinition className={styles.container} />,
    {
      width: 1200,
      height: 630,
    },
  );
};
