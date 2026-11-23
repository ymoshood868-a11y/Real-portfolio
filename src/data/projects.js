import posImage from "../assets/image.png";
import agrilegacyImage from "../assets/image copy.png";
import gymImage from "../assets/image copy 2.png";
import restaurantImage from "../assets/image copy 3.png";

export const projects = [
  {
    id: 1,
    title: "HostelHub",
    description:
      "Hostel booking and management platform with real-time availability, secure payments, and admin dashboard.",
    image: "https://picsum.photos/seed/hostelhub2024/800/500",
    tags: [
      { label: "Vue.js", color: "accent" },
      { label: "Laravel", color: "secondary" },
      { label: "MySQL", color: "green" },
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 2,
    title: "CBT Examination System",
    description:
      "Online computer-based testing platform with auto-grading, timed exams, question banks, and result analytics.",
    image: "https://picsum.photos/seed/cbtexam2024/800/500",
    tags: [
      { label: "Vue.js", color: "accent" },
      { label: "PHP", color: "secondary" },
      { label: "MySQL", color: "green" },
    ],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 3,
    title: "Restaurant Website",
    description:
      "Online reservation and menu platform with table booking, order management, and customer engagement features.",
    image: restaurantImage,
    tags: [
      { label: "React", color: "accent" },
      { label: "Node.js", color: "secondary" },
      { label: "MongoDB", color: "purple" },
    ],
    liveUrl: "https://ymoshood868-a11y.github.io/Restaurant-/",
    githubUrl: "https://github.com/ymoshood868-a11y/Restaurant-",
  },
  {
    id: 4,
    title: "Gym Management System",
    description:
      "Membership and fitness tracking platform with workout plans, progress analytics, and payment integration.",
    image: gymImage,
    tags: [
      { label: "Vue.js", color: "accent" },
      { label: "Laravel", color: "secondary" },
      { label: "PostgreSQL", color: "green" },
    ],
    liveUrl: "https://ymoshood868-a11y.github.io/Gym-project/",
    githubUrl: "https://github.com/ymoshood868-a11y/Gym-project",
  },
  {
    id: 5,
    title: "Agrilegacy",
    description:
      "Agriculture heritage platform connecting farmers, buyers, and agribusinesses with modern digital tools for crop management and trade.",
    image: agrilegacyImage,
    tags: [
      { label: "HTML5", color: "accent" },
      { label: "CSS3", color: "secondary" },
      { label: "JavaScript", color: "green" },
    ],
    liveUrl: "https://ymoshood868-a11y.github.io/Agrilegacy/",
    githubUrl: "https://github.com/ymoshood868-a11y/Agrilegacy",
  },
  {
    id: 6,
    title: "POS Transaction Dashboard",
    description:
      "Point-of-sale transaction dashboard with real-time sales tracking, revenue analytics, product performance insights, and interactive data visualizations.",
    image: posImage,
    tags: [
      { label: "React", color: "accent" },
      { label: "JavaScript", color: "secondary" },
      { label: "CSS3", color: "green" },
    ],
    liveUrl: "https://ymoshood868-a11y.github.io/POS-dashboard/",
    githubUrl: "https://github.com/ymoshood868-a11y/POS-dashboard",
  },
];
