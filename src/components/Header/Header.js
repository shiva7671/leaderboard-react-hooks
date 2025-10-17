import {HeaderContainer,HeaderElementsContainer,Logo} from "./styledComponents.js"

const Header=()=>{
    return(
        <HeaderContainer>
            <HeaderElementsContainer>
                <Logo src="https://assets.ccbp.in/frontend/hooks/leaderboard/nxt-code-logo-img.png" alt="logo"/>
            </HeaderElementsContainer>
        </HeaderContainer>
    )
}
export default Header