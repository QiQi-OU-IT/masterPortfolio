import React, { Component } from "react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import TopButton from "../../components/topButton/TopButton";

// ❌ Bỏ Accordion nếu không dùng nữa
// import ExperienceAccordion from "../../containers/experienceAccordion/ExperienceAccordion.js";
import "./Experience.css";
import { experience } from "../../portfolio.js";
import { Fade } from "react-reveal";
import ExperienceImg from "./ExperienceImg";

// ✅ Import ảnh (đổi tên file cho khớp thực tế của bạn)
import g1 from "../../assets/images/gallery/3.png";
import g2 from "../../assets/images/gallery/2.png";
import g3 from "../../assets/images/gallery/4.png";
import g4 from "../../assets/images/gallery/5.png";
import g5 from "../../assets/images/gallery/1.png";
import g6 from "../../assets/images/gallery/6.png";
import g7 from "../../assets/images/gallery/7.png";
import g8 from "../../assets/images/gallery/8.png";
import g9 from "../../assets/images/gallery/9.png";
import g10 from "../../assets/images/gallery/10.png";
import g11 from "../../assets/images/gallery/11.png";
import g12 from "../../assets/images/gallery/12.png";
import g13 from "../../assets/images/gallery/13.png";
import g14 from "../../assets/images/gallery/14.png";
import g15 from "../../assets/images/gallery/15.png";
import g16 from "../../assets/images/gallery/16.png";
import g17 from "../../assets/images/gallery/17.png";
import g18 from "../../assets/images/gallery/18.png";

const gallery = [
  g1,
  g2,
  g3,
  g4,
  g5,
  g6,
  g7,
  g8,
  g9,
  g10,
  g11,
  g12,
  g13,
  g14,
  g15,
  g16,
  g17,
  g18,
];

class Experience extends Component {
  render() {
    const theme = this.props.theme;
    return (
      <div className="experience-main">
        <Header theme={theme} />

        {/* ——— PHẦN TRÊN: giữ nguyên để tuỳ chỉnh ——— */}
        <div className="basic-experience">
          <Fade bottom duration={2000} distance="40px">
            <div className="experience-heading-div">
              <div className="experience-heading-img-div">
                <img
                  src={require("../../assets/images/h2bh/sinhHoatCLB.JPG")}
                  alt="Experience"
                  style={{ maxWidth: "100%", height: "auto" }}
                />
              </div>
              <div className="experience-heading-text-div">
                <h1
                  className="experience-heading-text"
                  style={{ color: theme.text }}
                >
                  {experience.title}
                </h1>
                <h3
                  className="experience-heading-sub-text"
                  style={{ color: theme.text }}
                >
                  {experience.subtitle}
                </h3>
                <p
                  className="experience-header-detail-text subTitle"
                  style={{ color: theme.secondaryText }}
                >
                  {experience.description}
                </p>
              </div>
            </div>
          </Fade>
        </div>

        <div className="experience-gallery">
          <Fade bottom duration={1200} distance="20px">
            <div className="experience-gallery-title">
              <h2 style={{ textAlign: "center", marginBottom: "24px" }}>
                Danh sách thành viên CLB
              </h2>
            </div>
          </Fade>
        </div>

        {/* ——— PHẦN DƯỚI: thay Accordion bằng GALLERY ——— */}
        <div className="experience-gallery">
          <Fade bottom duration={1200} distance="20px">
            <div className="experience-gallery-grid">
              {gallery.map((src, i) => (
                <figure key={i} className="experience-gallery-item">
                  <a href={src} target="_blank" rel="noopener noreferrer">
                    <img src={src} alt={`clb-${i + 1}`} />
                  </a>
                </figure>
              ))}
            </div>
          </Fade>
        </div>

        <Footer theme={this.props.theme} onToggle={this.props.onToggle} />
        <TopButton theme={this.props.theme} />
      </div>
    );
  }
}

export default Experience;
