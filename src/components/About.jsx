import { about } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { 
  SiPython, SiJavascript, SiReact, SiMysql, 
  SiPandas, SiNumpy,
  SiScikitlearn, SiGradio,
  SiFlask, SiSupabase
} from "react-icons/si";
import { 
  FaDatabase, FaChartBar, FaChartPie, FaBrain, 
  FaCogs, FaCheckCircle, FaServer, FaRobot, FaFileExcel, FaChartLine,
  FaHtml5, FaCss3Alt, FaSpider, FaCode, FaNetworkWired
} from "react-icons/fa";

const iconMap = {
  "Python": <SiPython />,
  "JavaScript": <SiJavascript />,
  "React.js": <SiReact />,
  "SQL": <FaDatabase />,
  "MySQL": <SiMysql />,
  "Power BI": <FaChartBar />,
  "Tableau": <FaChartLine />,
  "Excel": <FaFileExcel />,
  "Pandas": <SiPandas />,
  "NumPy": <SiNumpy />,
  "Matplotlib": <FaChartBar />,
  "Exploratory Data Analysis (EDA)": <FaChartPie />,
  "Machine Learning": <FaBrain />,
  "Scikit-learn": <SiScikitlearn />,
  "OpenAI API": <FaRobot />,
  "Gradio": <SiGradio />,
  "Data Preprocessing": <FaCogs />,
  "Model Evaluation": <FaCheckCircle />,
  "HTML5": <FaHtml5 />,
  "CSS3": <FaCss3Alt />,
  "REST APIs": <FaServer />,
  "Flask": <SiFlask />,
  "Supabase": <SiSupabase />,
  "Scrapy": <FaSpider />,
  "BeautifulSoup": <FaCode />,
  "Requests": <FaNetworkWired />,
};

export default function About() {
  const ref = useReveal();

  return (
    <section className="section" id="about" ref={ref}>
      <div className="wrap">
        <div className="eyebrow reveal">About</div>
        <h2 className="section-title reveal">A little context</h2>
        <div className="about-grid">
          <div className="reveal">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="reveal">
            {about.skillGroups.map((group) => (
              <div className="skill-group" key={group.label}>
                <div className="skill-group-label mono">
                  {group.label.toUpperCase()}
                </div>
                <div className="stack-list">
                  {group.skills.map((skill) => (
                    <span key={skill}>
                      {iconMap[skill]} {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
