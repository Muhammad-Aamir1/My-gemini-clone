// import React from 'react'
import "./Main.css";
import { assets } from "../../assets/assets";
import { useContext } from "react";
import { Context } from "../../context/context";

const Main = () => {
  const {
    input,
    setInput,
    onSent,
    recentprompt,
    setRecentPrompt,
    prevPrompt,
    setPrevPrompt,
    showresult,
    setShowResult,
    loading,
    setLoading,
    resultData,
    setResultData,
  } = useContext(Context);

  return (
    <div className="main">
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} alt="" />
      </div>

      <div className="main-container">
        {!showresult ? (
          <>
            {" "}
            <div className="greet">
              <p>
                <span>Hello, Dev.</span>
              </p>
              <p>How can I help you today ?</p>
            </div>
            <div className="cards">
              <div className="card">
                <p>Help me incorporate more plant-based options in my diet</p>
                <img src={assets.compass_icon} alt="" />
              </div>{" "}
              <div className="card">
                <p>Help me compare these college majors</p>
                <img src={assets.bulb_icon} alt="" />
              </div>{" "}
              <div className="card">
                <p>Outline a way to home routine: organizing my closet</p>
                <img src={assets.message_icon} alt="" />
              </div>{" "}
              <div className="card">
                <p>Brainstorm team bonding activities for our work retreat</p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>{" "}
          </>
        ) : (
          <div className="result">
            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{recentprompt}</p>
            </div>
            <div className="resultdata">
              <img src={assets.gemini_icon} alt="" />

              {loading ? (
                <div className="help">
                  <hr />
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
              )}
            </div>
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              type="text"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => (e.code === "Enter" ? onSent() : null)}
              value={input}
              placeholder="Enter a prompt here"
            />

            <div>
              <img src={assets.gallery_icon} alt="" />
              <img src={assets.mic_icon} alt="" />
              {input ? (
                <img src={assets.send_icon} onClick={() => onSent()} alt="" />
              ) : null}
            </div>
          </div>
          <p className="info">
            Gemini may display inaccurate info, including about people, so
            double-check its responses. Your privacy and Gemini Apps
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
