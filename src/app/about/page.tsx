import Page from "./[word]/page";

// @ts-expect-error server-component
export default (): JSX.Element => <Page params={{ word: "infinity" }} />;
