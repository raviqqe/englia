import styled from "@emotion/styled";
import { ReactNode } from "react";

const Container = styled.li``;

const Content = styled.details``;

interface IProps {
  children: ReactNode;
}

export const MeaningItem = ({ children }: IProps) => (
  <Container>
    <Content>{children}</Content>
  </Container>
);
