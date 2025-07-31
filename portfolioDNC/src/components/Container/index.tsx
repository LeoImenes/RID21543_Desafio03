import * as s from './Container.styles';

interface Props {
    children: React.ReactNode;
}

const Container = ({ children }: Props) => {
  return (
    <s.Container>
      {children}
    </s.Container>
  )
}

export default Container