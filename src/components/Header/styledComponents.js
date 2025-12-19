import styled from 'styled-components'
import {Link} from 'react-router-dom'

export const NavbarHeader = styled.nav`
  background-color: ${props => props.bgColor};
  height: 60px;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: fixed;
  width: 100%;
  top: 0;
  z-index: 100;
`

export const LogoLink = styled(Link)`
  text-decoration: none;
`

export const HeaderLogo = styled.img`
  width: 120px;
`

export const ActionsContainer = styled.div`
  display: flex;
  align-items: center;
`

export const ThemeButton = styled.button`
  background: none;
  border: none;
  margin-right: 10px;
  cursor: pointer;
`

export const LogoutButton = styled.button`
  border: 1px solid ${props => props.color};
  background-color: ${props => props.bgColor};
  color: ${props => props.color};
  border-radius: 5px;
  padding: 5px 10px;
  font-family: Roboto;
  cursor: pointer;

  @media screen and (max-width: 768px) {
    display: none;
  }
`

export const LogoutIconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;

  @media screen and (min-width: 768px) {
    display: none;
  }
`

export const ProfileImage = styled.img`
  width: 30px;
  height: 30px;
  margin-right: 10px;
`

export const ModalContainer = styled.div`
  background-color: #cbd5e1;
  padding: 20px;
  border-radius: 10px;
  width: 250px;

  @media screen and (min-width: 768px) {
    width: 400px;
  }
`

export const ModalDesc = styled.p`
  font-family: Roboto;
  font-size: 15px;
  text-align: center;

  @media screen and (min-width: 768px) {
    font-size: 20px;
  }
`

export const ButtonsContainer = styled.div`
  display: flex;
  justify-content: space-b
`

export const CloseButton = styled.button`
  background-color: transparent;
  border: 1px solid #909090;
  padding: 8px 12px;
  color: #909090;
  font-family: Roboto;
  font-size: 12px;
  font-weight: bold;
  border-radius: 6px;
  cursor: pointer;
  outline: none;

  @media screen and (min-width: 768px) {
    font-size: 15px;
    padding: 13px 20px;
  }
`

export const ConfirmButton = styled.button`
  background-color: #3b82f6; /* primary action */
  border: none;
  padding: 8px 12px;
  color: #ffffff;
  font-family: Roboto;
  font-size: 12px;
  font-weight: bold;
  border-radius: 6px;
  cursor: pointer;
  outline: none;

  @media screen and (min-width: 768px) {
    font-size: 15px;
    padding: 13px 20px;
  }
`
