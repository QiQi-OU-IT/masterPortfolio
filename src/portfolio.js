/* OU HELP TO BE HELPED CLUB — Site Config */

// Website related settings
const settings = {
  isSplash: false, // Đặt false nếu không muốn màn hình Splash
};

// SEO
const seo = {
  title: "OU HELP TO BE HELPED CLUB",
  description:
    "Câu lạc bộ hỗ trợ sinh viên quốc tế tại Trường Đại học Mở TP.HCM. Kết nối – Hỗ trợ – Đồng hành.",
  og: {
    title: "OU HELP TO BE HELPED CLUB",
    type: "website",
    url: "https://www.facebook.com/profile.php?id=61564442214813", // Trang Facebook chính thức
  },
};

// Home Page
const greeting = {
  title: "OU HELP TO BE HELPED CLUB",
  logo_name: "OUH2BH",
  nickname: "OUH2BH",
  subTitle:
    "Câu lạc bộ hỗ trợ người học nước ngoài học tập tại Trường Đại học Mở TP.HCM. Xin chào!",
  resumeLink: "", // có thể để link brochure/đề án CLB nếu có
  portfolio_repository: "",
  githubProfile: "",
};

// Socials
const socialMediaLinks = [
  {
    name: "Gmail",
    link: "mailto:ouhelptobehelped@ou.edu.vn",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
  {
    name: "Facebook",
    link: "https://www.facebook.com/profile.php?id=61564442214813",
    fontAwesomeIcon: "fa-facebook-f",
    backgroundColor: "#1877F2",
  },
];

// Skills / What we do
const skills = {
  aboutClub: [
    {
      title: "Mục Tiêu",
      fileName: require("./assets/images/h2bh/9.jpg"),
      skills: [
        "- Câu lạc bộ OU H2BH là câu lạc bộ kết nối mạng lưới các thành viên là người nước ngoài học tập ở các bậc, hệ tại trường Đại học Mở Thành phố Hồ Chí Minh; Người học tham gia chương trình liên kết, trao đổi tại các ngành đào tạo của Trường; Người học Việt Nam đang học tập tại Trường. Là đại sứ người nước ngoài của Trường trong quá trình tham gia các hoạt động gắn kết với các đơn vị trong và ngoài Trường.",
        "- Câu lạc bộ OU H2BH được thành lập nhằm hỗ trợ đời sống người nước ngoài trong suốt quá trình học tập và sinh sống tại Trường. Hỗ trợ về nhà ở, mở sim điện thoại, mở tài khoản ngân hàng,… Bên cạnh đó, có nhiệm vụ duy trì mối quan hệ xã hội, tổ chức các hoạt động ngoại khóa, tìm hiểu về văn hóa giữa các quốc gia với nhau và xây dựng một cộng đồng người học đa văn hóa ngay tại Trường.",
      ],
      softwareSkills: [],
    },
  ],

  advisors: [
    {
      title: "Cô Nguyễn Thị Diệu Linh",
      fileName: require("./assets/images/h2bh/coDieuLinh.jpg"),
      skills: ["Phó Trưởng phòng Phòng Công tác Sinh viên và Truyền Thông"],
      softwareSkills: [],
    },
    {
      title: "Chị Lê Hoàng Yến Thanh",
      fileName: require("./assets/images/h2bh/chiYenThanh.jpg"),
      skills: ["Chuyên viên Phòng Công tác Sinh viên và Truyền Thông"],
      softwareSkills: [],
    },
  ],

  board: [
    {
      title: "Huỳnh Thị Kim Chi",
      fileName: require("./assets/images/h2bh/huynhThiKimChi.jpg"),
      skills: ["Chủ Nhiệm Câu Lạc Bộ Nhiệm Kỳ 2024 - 2025"],
      softwareSkills: [],
    },
    {
      title: "Bùi Gia Nhất Khanh",
      fileName: require("./assets/images/h2bh/buiGiaNhatKhanh.jpg"),
      skills: ["Phó Chủ Nhiệm Câu Lạc Bộ Nhiệm Kỳ 2024 - 2025"],
      softwareSkills: [],
    },
    {
      title: "Lê Việt Hải Quân",
      fileName: require("./assets/images/h2bh/leVietHaiQuan.jpg"),
      skills: ["Phó Chủ Nhiệm Câu Lạc Bộ Nhiệm Kỳ 2024 - 2025"],
      softwareSkills: [],
    },
    // thêm các thành viên khác ở đây
  ],
};

// Education / Competitive sites (ẩn hoặc tái dụng cho đối tác/kênh chính thức nếu theme bắt buộc)
const competitiveSites = { competitiveSites: [] };

// Degrees (t tuỳ chọn: để trống nếu không dùng trong theme)
const degrees = {
  degrees: [
    {
      descriptions: [
        "ĐẠT THÀNH TÍCH XUẤT SẮC TRONG HOẠT ĐỘNG CLB – ĐỘI – NHÓM TRƯỜNG ĐẠI HỌC MỞ TP.HCM NĂM HỌC 2024-2025 ",
      ],
      // website_link: "https://ou.edu.vn/",
    },
  ],
};

// Certifications (để trống)
const certifications = {
  certifications: [
    {
      title: "Machine Learning",
      subtitle: "- Andrew Ng",
      logo_path: "stanford_logo.png",
      certificate_link: "https://coursera.org/cert...",
      alt_name: "Stanford",
      color_code: "#8C151599",
    },
  ],
};

// Experience (đổi thành ‘Tổ chức & Tình nguyện’ nếu cần)
const experience = {
  title: "OU HELP TO BE HELPED CLUB",
  // subtitle: "Câu Lạc Bộ Hỗ Trợ Người Học Nước Ngoài Học Tập Tại Trường Đại Học Mở Thành Phố Hồ Chí Minh",
  description: "Together We Help, Together We Grow.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Sự kiện",
      work: true,
      experiences: [
        {
          title: "Orientation Day & Campus Tour",
          company: "OUH2BH",
          company_url: "https://ou.edu.vn/",
          logo_path: "ou_logo.png",
          duration: "Hàng học kỳ",
          location: "TP.HCM, Việt Nam",
          description:
            "Đón tân sinh viên quốc tế, giới thiệu học vụ, thư viện, các dịch vụ hỗ trợ tại trường.",
          color: "#0aa4b4",
        },
        {
          title: "Language Exchange & Văn hoá",
          company: "OUH2BH",
          company_url: "https://ou.edu.vn/",
          logo_path: "ou_logo.png",
          duration: "Hàng tháng",
          location: "TP.HCM, Việt Nam",
          description:
            "Không gian giao lưu ngôn ngữ, khám phá văn hoá Việt Nam và các quốc gia của sinh viên.",
          color: "#3b82f6",
        },
      ],
    },
    {
      title: "Tình nguyện viên",
      experiences: [
        {
          title: "Buddy Program",
          company: "OUH2BH",
          company_url: "https://ou.edu.vn/",
          logo_path: "ou_logo.png",
          duration: "Xuyên suốt năm học",
          location: "TP.HCM, Việt Nam",
          description:
            "Kết nối 1-1 giữa thành viên CLB và sinh viên quốc tế để hỗ trợ học tập, sinh hoạt, và hội nhập.",
          color: "#10b981",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects / Chương trình",
  description:
    "Các chương trình trọng điểm được triển khai bởi OUH2BH cho cộng đồng sinh viên quốc tế.",
  avatar_image_path: "projects_image.svg",
};

// Publications (không sử dụng)
const publicationsHeader = {
  title: "",
  description: "",
  avatar_image_path: "projects_image.svg",
};

const publications = { data: [] };

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Liên hệ",
    profile_image_path: "animated_ashutosh.png",
    description:
      "CLB phản hồi trong giờ hành chính (GMT+7). Liên hệ qua email hoặc Facebook để được hỗ trợ nhanh nhất.",
  },
  blogSection: {
    title: "Bản tin",
    subtitle: "Cập nhật sự kiện và hoạt động trên fanpage Facebook của CLB.",
    link: "https://www.facebook.com/profile.php?id=61564442214813",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Địa điểm",
    subtitle: "TP. Hồ Chí Minh, Việt Nam",
    locality: "TP.HCM",
    country: "Việt Nam",
    region: "",
    postalCode: "",
    streetAddress: "",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://maps.app.goo.gl/", // có thể cập nhật link cơ sở OU
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
