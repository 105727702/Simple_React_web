import React from "react";
import TapestryCard from "./TapestryCard";
import "../styles/index.css";

function TapestryCardGroup({ showCards }) {
  const cards = [
    {
      headline: "Rebuild the Hidden Gem of Khmer Architecture",
      location: "Chùa Kh’Leang (Sóc Trăng), Vietnam",
      img: "https://i.vnbusiness.vn/2021/06/07/Chua-Khmer-Nam-Bo-7911-1623055100_860x0.jpg",
      video: "https://tapestry-storage-a0fkf0afgte8hndt.z01.azurefd.net/elephanta-data/multimedia/elephanta_hover2.mp4",
      overview:
        "Recreate the intricate carvings and vibrant colors of the Khmer architecture at Chùa Kh’Leang through AI vision.",
      publish: "2024",
      languages: ["English"],
    },
    {
      headline: "Dive into the Forgotten Ship of Pearl Harbor",
      location: "Pearl Harbor, United States",
      img: "https://tapestry-storage-a0fkf0afgte8hndt.z01.azurefd.net/uss-utah-data/multimedia/uss_utah_card_image.jpg",
      video: "https://tapestry-storage-a0fkf0afgte8hndt.z01.azurefd.net/uss-utah-data/multimedia/utah_hover_3.mp4",
      overview:
        "Explore above and below the water at this WWII memorial to learn the stories of the USS Utah and her survivors.",
      publish: "2024",
      languages: ["English"],
    },
    {
      headline: "A Rock-Cut Marvel of India's Ancient Past",
      location: "Gharapuri Island, India",
      img: "https://tapestry-storage-a0fkf0afgte8hndt.z01.azurefd.net/elephanta-data/multimedia/elephanta_card.jpg",
      video: "",
      overview:
        "Immerse yourself in the rich history and profound significance of the main cave temple on Elephanta Island.",
      publish: "2024",
      languages: ["English", "Hindi"],
    },
    {
      headline: "",
      location: "",
      img: "",
      video: "",
      overview:
        "",
      publish: "",
      languages: ["", ""],
    },
  ];

  return (
    <div className={`tapestryCard_Group${showCards ? " show" : ""}`}>
      {showCards &&
        cards.map((card, idx) => (
          <div
            key={idx}
            className={`card-fade ${showCards ? "show" : ""}`}
            style={{ transitionDelay: `${idx * 0.2}s` }}
          >
            <TapestryCard {...card} />
          </div>
        ))}
    </div>
  );
}

export default TapestryCardGroup;