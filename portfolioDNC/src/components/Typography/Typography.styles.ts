import styled from "styled-components";

interface TypographyProps {
  fontSize?: string;
  color?: string;
  fontWeight?: string;
  textAlign?: string;
  children?: React.ReactNode;
}


export const Typography = styled.p<TypographyProps>`
  font-size: ${props => props.fontSize || "16px"};
  color: ${props => props.color || "black"};
  font-weight: ${props => props.fontWeight || "normal"};
  text-align: ${props => props.textAlign || "left"};
`