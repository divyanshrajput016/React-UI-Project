import React from 'react'
import Section1 from '../components/section 1/section1'
import Section2 from '../components/section 2/section2'

const users = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro: "Full-stack developer passionate about building scalable web applications and clean UI."
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop",
    intro: "Backend engineer specializing in Node.js, APIs, databases, and system architecture."
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop",
    intro: "UI/UX designer focused on creating intuitive and user-friendly digital experiences."
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop",
    intro: "Software engineer with experience in cloud computing and modern DevOps workflows."
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1551836022-4c4c79ecde51?q=80&w=800&auto=format&fit=crop",
    intro: "Frontend developer skilled in React, Tailwind CSS, and building responsive interfaces."
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=800&auto=format&fit=crop",
    intro: "Data analyst who loves turning raw data into meaningful insights and dashboards."
  }
];


const App = () => {
  return (
    <div>
      <Section1 users={users}/>
      <Section2 />
    </div>
  )
}

export default App
