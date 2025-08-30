import React from "react";
import "./Certifications.css";
import { Fade } from "react-reveal";

// 👉 Thay ảnh của bạn tại đây (đặt file trong src/assets/images/)
const achievements = [
  {
    src: require("../../assets/images/thanhtuu2025.png"),
    caption:
      "Đạt Thành Tích Xuất Sắc Trong Hoạt Động Ngoại Khoá NĂM HỌC 2024 - 2025",
  },
  // {
  //   src: require("../../assets/images/achieve2.jpg"),
  //   caption: "Hoạt động giao lưu văn hoá Việt–Hàn",
  // },
  // {
  //   src: require("../../assets/images/achieve3.jpg"),
  //   caption: "Orientation Day – Đón tân SV quốc tế",
  // },
  // thêm ảnh nữa nếu muốn...
];

export default function Certifications(props) {
  const theme = props.theme;

  return (
    <div className="main" id="achievements">
      <div className="certs-header-div">
        <Fade bottom duration={2000} distance="20px">
          <h1 className="certs-header" style={{ color: theme.text }}>
            Thành Tựu
          </h1>
          <p
            className="subTitle"
            style={{ color: theme.secondaryText, marginTop: 8 }}
          >
            Những khoảnh khắc, giải thưởng và hoạt động nổi bật của CLB.
          </p>
        </Fade>
      </div>

      <div className="gallery-grid">
        {achievements.map((item, i) => (
          <figure key={i} className="gallery-item">
            <img src={item.src} alt={item.caption || `achievement-${i}`} />
            {item.caption ? <figcaption>{item.caption}</figcaption> : null}
          </figure>
        ))}
      </div>
    </div>
  );
}
