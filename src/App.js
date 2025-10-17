import Header from "./components/Header/Header.js"
import LeaderBoard from "./components/LeaderBoard/LeaderBoard.js"
import {GlobalStyle,MainContainer,Title,Description} from "./styledComponents.js"

const App=()=>{
  return(
    <>
      <GlobalStyle/>
      <MainContainer>
        <Header/>
        <Title>Think &lt;Code&gt; Innovate</Title>
        <Description>Make it work, Make it right, Make it fast</Description>
        <LeaderBoard/>
      </MainContainer>
    </>
  )
}

export default App
