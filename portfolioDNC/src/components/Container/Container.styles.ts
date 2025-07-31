import styled from "styled-components";

interface ContainerProps {
  height?: string;
 display?: string;
 justifyContent?: string;
 alignItems?: string
}


export const Container = styled.div<ContainerProps>`
  width: 100%;
  height: ${({ height }) => height || "100%"};
  display: ${({ display }) => display || "flex"};
  justify-content: ${({ justifyContent }) => justifyContent || "center"};
  align-items: ${({ alignItems }) => alignItems || "center"};
  padding: 0 20px;`