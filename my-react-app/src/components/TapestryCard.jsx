import React from "react";


function TapestryCard({ headline, location, img, video, overview, publish, languages }) {
  return (
    <div className="tapestryCard indexCard">
      <div className="tapestryCard_Img">
        <div className="c_ImgText">
          <div className="tapestryCard_Headline">{headline}</div>
          <div className="tapestryCard_Location">{location}</div>
        </div>
        <div className="c_ImgGradient"></div>
        <img className="c_img c_img_videoHover" src={img} alt={headline} />
        <video className="c_video" src={video} autoPlay loop muted></video>
      </div>
      <div className="tapestryCard_TextGroup">
        <div className="map_resText">
          <div className="tapestryCard_Headline">{headline}</div>
          <div className="tapestryCard_Location">{location}</div>
        </div>
        <div className="tapestryCard_Overview">{overview}</div>
        <div className="tapestryCard_PublishDate">Published: {publish}</div>
        <div className="tapestryCard_BottomGroup">
          <button className="tapestryCard_Button" onClick={() => window.open("#")}>Explore</button>
          <div className="tapestryCard_language">
            {languages.map((lang, idx) => <div key={idx}>{lang}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TapestryCard;