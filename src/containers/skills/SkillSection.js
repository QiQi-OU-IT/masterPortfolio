import React, { Component } from "react";
import "./Skills.css";
import SoftwareSkill from "../../components/softwareSkills/SoftwareSkill";
import { Fade } from "react-reveal";
import DataScienceImg from "./DataScienceImg";
import FullStackImg from "./FullStackImg";
import CloudInfraImg from "./CloudInfraImg";
import DesignImg from "./DesignImg";

// helper nhận diện URL
const isUrl = (s) => typeof s === "string" && /^https?:\/\//i.test(s);

function GetSkillSvg(props) {
  const { fileName, imageUrl, theme } = props;
  const srcKey = imageUrl ?? fileName;

  // 1) Các SVG “đặc biệt” giữ nguyên
  if (srcKey === "DataScienceImg") return <DataScienceImg theme={theme} />;
  if (srcKey === "FullStackImg") return <FullStackImg theme={theme} />;
  if (srcKey === "CloudInfraImg") return <CloudInfraImg theme={theme} />;

  // 2) Ảnh URL online
  if (typeof srcKey === "string" && isUrl(srcKey)) {
    return (
      <img
        src={srcKey}
        alt="illustration"
        loading="lazy"
        style={{ maxWidth: "100%", height: "auto" }}
      />
    );
  }

  // 3) Ảnh local (require/import). Webpack/Vite có thể trả string hoặc module { default: url }
  const resolved =
    srcKey && typeof srcKey === "object" && srcKey.default
      ? srcKey.default
      : srcKey;

  if (resolved) {
    return (
      <img
        src={resolved}
        alt="illustration"
        loading="lazy"
        style={{ maxWidth: "100%", height: "auto" }}
      />
    );
  }

  // 4) Fallback
  return <DesignImg theme={theme} />;
}
class SkillSection extends Component {
  render() {
    const { theme, data = [] } = this.props;

    return (
      <div>
        {data.map((skill, i) => {
          return (
            <div key={i} className="skills-main-div">
              <Fade left duration={2000}>
                <div className="skills-image-div">
                  <GetSkillSvg fileName={skill.fileName} theme={theme} />
                </div>
              </Fade>

              <div className="skills-text-div">
                <Fade right duration={1000}>
                  <h1 className="skills-heading" style={{ color: theme.text }}>
                    {skill.title}
                  </h1>
                </Fade>
                <Fade right duration={1500}>
                  <SoftwareSkill logos={skill.softwareSkills || []} />
                </Fade>
                <Fade right duration={2000}>
                  <div>
                    {(skill.skills || []).map((skillSentence, idx) => (
                      <p
                        key={idx}
                        className="subTitle skills-text"
                        style={{ color: theme.secondaryText }}
                      >
                        {skillSentence}
                      </p>
                    ))}
                  </div>
                </Fade>
              </div>
            </div>
          );
        })}
      </div>
    );
  }
}

export default SkillSection;
