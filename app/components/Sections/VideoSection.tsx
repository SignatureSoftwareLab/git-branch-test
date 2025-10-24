"use client";
import { useState } from "react";

export default function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    setIsPlaying(true);
  };

  return (
    <div className="video-section">
      <div className="video-container">
        {!isPlaying ? (
          // Thumbnail with play button
          <div
            className="video-thumbnail"
            style={{
              backgroundImage: `url('https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/video3_smartphones-7872546.png?format=webp')`,
            }}
            onClick={handlePlayClick}
          >
            <div className="play-button">
              <span className="play-icon">▶</span>
            </div>
          </div>
        ) : (
          // YouTube embed when playing
          <div
            className="video-wrapper"
            style={{
              position: "relative",
              paddingBottom: "56.25%",
              height: 0,
              overflow: "hidden",
              borderRadius: "1rem",
              boxShadow: "0px 0px 17px 0px rgba(255, 255, 255, 1)",
            }}
          >
            <iframe
              src="https://www.youtube.com/embed/FvbrBDyfXUk?autoplay=1"
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                border: "none",
              }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title="Shiba Eats Video"
            />
          </div>
        )}
      </div>

      <style jsx>{`
        .video-section {
          margin-top: 3rem;
        }

        .video-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .video-thumbnail {
          position: relative;
          padding-bottom: 56.25%; /* 16:9 aspect ratio */
          background-size: cover;
          background-position: center;
          border-radius: 1rem;
          box-shadow: 0px 0px 17px 0px rgba(255, 255, 255, 1);
          cursor: pointer;
          overflow: hidden;
        }

        .play-button {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 80px;
          height: 80px;
          background: rgba(243, 121, 52, 0.9);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .play-button:hover {
          background: rgba(243, 121, 52, 1);
          transform: translate(-50%, -50%) scale(1.1);
        }

        .play-icon {
          color: white;
          font-size: 2rem;
          margin-left: 5px; /* Adjusts the play icon position */
        }

        .video-wrapper {
          border-radius: 1rem;
          overflow: hidden;
        }

        @media (max-width: 768px) {
          .play-button {
            width: 60px;
            height: 60px;
          }

          .play-icon {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}

// video with auto play
// "use client";
// import { useState } from "react";

// export default function VideoSection() {
//   const [isPlaying, setIsPlaying] = useState(false);

//   const handlePlayClick = () => {
//     setIsPlaying(true);
//   };

//   return (
//     <div className="video-section">
//       <div className="video-container">
//         {!isPlaying ? (
//           // Thumbnail with play button
//           <div
//             className="video-thumbnail"
//             style={{
//               backgroundImage: `url('https://content.app-sources.com/s/884611405913545541/uploads/Imágenes/video3_smartphones-7872546.png?format=webp')`,
//             }}
//           >
//             <div className="play-button" onClick={handlePlayClick}>
//               <span className="play-icon">▶</span>
//             </div>
//           </div>
//         ) : (
//           // YouTube embed when playing
//           <div
//             className="video-wrapper"
//             style={{
//               position: "relative",
//               paddingBottom: "56.25%",
//               height: 0,
//               overflow: "hidden",
//               borderRadius: "1rem",
//               boxShadow: "0px 0px 17px 0px rgba(255, 255, 255, 1)",
//             }}
//           >
//             <iframe
//               src="https://www.youtube.com/embed/FvbrBDyfXUk?autoplay=1&mute=1"
//               style={{
//                 position: "absolute",
//                 top: 0,
//                 left: 0,
//                 width: "100%",
//                 height: "100%",
//                 border: "none",
//               }}
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//               allowFullScreen
//               title="Shiba Eats Video"
//             />
//           </div>
//         )}
//       </div>

//       <style jsx>{`
//         .video-section {
//           margin-top: 3rem;
//         }

//         .video-container {
//           max-width: 800px;
//           margin: 0 auto;
//         }

//         .video-thumbnail {
//           position: relative;
//           padding-bottom: 56.25%; /* 16:9 aspect ratio */
//           background-size: cover;
//           background-position: center;
//           border-radius: 1rem;
//           box-shadow: 0px 0px 17px 0px rgba(255, 255, 255, 1);
//           overflow: hidden;
//           cursor: pointer;
//         }

//         .play-button {
//           position: absolute;
//           top: 50%;
//           left: 50%;
//           transform: translate(-50%, -50%);
//           width: 80px;
//           height: 80px;
//           background: rgba(243, 121, 52, 0.9);
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           transition: all 0.3s ease;
//           cursor: pointer;
//         }

//         .play-button:hover {
//           background: rgba(243, 121, 52, 1);
//           transform: translate(-50%, -50%) scale(1.1);
//         }

//         .play-icon {
//           color: white;
//           font-size: 2rem;
//           margin-left: 5px;
//         }

//         .video-wrapper {
//           border-radius: 1rem;
//           overflow: hidden;
//         }

//         @media (max-width: 768px) {
//           .play-button {
//             width: 60px;
//             height: 60px;
//           }

//           .play-icon {
//             font-size: 1.5rem;
//           }
//         }
//       `}</style>
//     </div>
//   );
// }
