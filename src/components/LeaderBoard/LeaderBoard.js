import {useState,useEffect} from "react"

import LeaderBoardTable from "../LeaderBoardTable/LeaderBoardTable.js"
import {LeaderboardContainer,LoadingViewContainer,ErrorMessage} from "./styledComponents.js"
import {ThreeDots} from "react-loader-spinner"

const apiStatusConstants={
    initial:"INITIAL",
    inProgress:"IN_PROGRESS",
    success:"SUCCESS",
    failure:"FAILURE"
}
const LeaderBoard=()=>{
    const [apiResponse,setApiResponse]=useState({
        status:apiStatusConstants.initial,
        data:null,
        errorMsg:null
    })
    useEffect(()=>{
        const getleaderboardData=async()=>{
            const url="https://apis.ccbp.in/leaderboard"
            const options={
                method:"GET",
                headers:{
                    Authorization:
                        `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6InJhaHVsIiwicm9sZSI6IlBSSU1FX1VTRVIiLCJpYXQiOjE2MjMwNjU1MzJ9.D13s5wN3Oh59aa_qtXMo3Ec4wojOx0EZh8Xr5C5sRkU`
                }
            }
            setApiResponse({
                status:apiStatusConstants.inProgress,
                data:null,
                errorMsg:null
            })
            const response=await fetch(url,options)
            const responseData= await response.json()
            console.log(responseData)
            if (response.ok){
                setApiResponse((prevApiResponse)=>({
                    ...prevApiResponse,
                    status:apiStatusConstants.success,
                    data:responseData,
                    errorMsg:null
                }))
            }
            else{
                setApiResponse((prevApiResponse)=>({
                    ...prevApiResponse,
                    status:apiStatusConstants.failure,
                    data:null,
                    errorMsg:responseData.error_msg
                }))
            }
        }
        getleaderboardData()
    },[])

    //Views
    const renderLoadingView=()=>(
        <LoadingViewContainer>
            <ThreeDots color="white" height={40} width={50}/>
        </LoadingViewContainer>
    )
    const renderSuccessView=()=>{
        const {data}=apiResponse
        const formattedLeaderboardData=data.leaderboard_data.map((eachUser)=>({
        id:eachUser.id,
        rank:eachUser.rank,
        name:eachUser.name,
        profileImgUrl:eachUser.profile_image_url,
        score:eachUser.score,
        language:eachUser.language,
        timeSpent:eachUser.timeSpent
        }))
        return <LeaderBoardTable leaderboardData={formattedLeaderboardData}/>
    }
    const renderFailureView=()=>{
        const {errorMsg}=apiResponse
        return <ErrorMessage>{errorMsg}</ErrorMessage>
    }


    const renderLeaderboard=()=>{
        const {status}=apiResponse
        switch(status){
            case apiStatusConstants.inProgress:
                return renderLoadingView()
            case apiStatusConstants.success:
                return renderSuccessView()
            case apiStatusConstants.failure:
                return renderFailureView()
            default:
                return null
        }

    }
    return(
        <LeaderboardContainer>{renderLeaderboard()}</LeaderboardContainer>
    )
}

export default LeaderBoard