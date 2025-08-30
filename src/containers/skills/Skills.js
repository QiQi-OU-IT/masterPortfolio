import React from "react";
import "./Skills.css";
import SkillSection from "./SkillSection";
import { Fade } from "react-reveal";
import { skills } from "../../portfolio"; // nhớ import skills từ file config

// Component nhỏ để tái sử dụng
function Section({ title, data, theme }) {
  return (
    <div className="skills-block">
      <div className="skills-header-div">
        <Fade bottom duration={2000} distance="20px">
          <h1 className="skills-header" style={{ color: theme.text }}>
            {title}
          </h1>
        </Fade>
      </div>
      <SkillSection theme={theme} data={data} />
    </div>
  );
}

export default function Skills(props) {
  const theme = props.theme;

  return (
    <div className="main" id="skills">
      {/* Phần 1: Mục tiêu */}
      <Section title="Mục Tiêu" data={skills.aboutClub} theme={theme} />

      {/* Phần 3: Ban cố vấn */}
      <Section title="Ban Cố Vấn" data={skills.advisors} theme={theme} />

      {/* Phần 2: Ban chủ nhiệm */}
      <Section title="Cơ Cấu Ban Chủ Nhiệm" data={skills.board} theme={theme} />
    </div>
  );
}
