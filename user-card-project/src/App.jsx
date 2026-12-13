import React from 'react'
import Card from './components/card'

const users = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500',
    user: 'Beverly Little',
    designation: 'JAVASCRIPT DEVELOPER',
    description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque aliquam aliquid porro!',
    lf: '12.8k',
    tf: '12.8k',
    if: '12.8k',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1770096951056-c94a812e9fd4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    user: 'Aarav Sharma',
    designation: 'FRONTEND ENGINEER',
    description: 'Building clean React interfaces and smooth user experiences for web apps.',
    lf: '8.4k',
    tf: '5.1k',
    if: '19.2k',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1760543998147-117ae5649c5c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    user: 'Ananya Verma',
    designation: 'UI/UX DESIGNER',
    description: 'Focused on design systems, typography, and intuitive product flows.',
    lf: '5k',
    tf: '9.0k',
    if: '24.6k',
  },
  {
    id: 4,
    image: 'https://plus.unsplash.com/premium_photo-1691030256264-59cdf9414ed1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    user: 'Naman Verma',
    designation: 'FDE Engineer',
    description: 'Working at Adobe. Understand Buisness requirement and build software according to their need',
    lf: '9k',
    tf: '7k',
    if: '2.6k',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1621523379646-ec4d96325720?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    user: 'Simran Choudhary',
    designation: 'Video Editor',
    description: 'Proficient Video Editor with 3YOE.',
    lf: '9.3k',
    tf: '5.7k',
    if: '1.6k',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1724674400840-5e3769d01ce9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    user: 'Raj Tiwari',
    designation: 'IOS Developer',
    description: 'Currently working at Apple Service Ltd 10+ YOE in diffrent software development domain',
    lf: '3k',
    tf: '7k',
    if: '4.1k',
  },
  {
    id: 7,
    image: 'https://plus.unsplash.com/premium_photo-1689551671548-79ff30459d2a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    user: 'Rinku Singh',
    designation: 'Hr Management ',
    description: 'Currently working in Tcs Handle human resource management.',
    lf: '1.3k',
    tf: '7.7k',
    if: '1.4k',
  },
  {
    id: 8,
    image: 'https://images.unsplash.com/photo-1621731446690-91bdf5f9c70f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    user: 'Ananya Verma',
    designation: 'Python full stack',
    description: 'Responsible for building scalable applicatiion and fast delivery.',
    lf: '1.3k',
    tf: '9.7k',
    if: '2.6k',
  },
  {
    id: 9,
    image: 'https://plus.unsplash.com/premium_photo-1689977927774-401b12d137d6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    user: 'Salman Khan',
    designation: 'Mern Stack Developer',
    description: 'Full Stack Developer with Devops Knowledge',
    lf: '15k',
    tf: '7k',
    if: '2k',
  },
  {
    id: 10,
    image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    user: 'Amitabh Bacchan',
    designation: 'Java Developer',
    description: 'Build Scalabe application Proficencey in Java SprinBoot',
    lf: '6.8k',
    tf: '8.8k',
    if: '12.6k',
  },
]

const App = () => {
  const handleHire = (userName) => {
    alert(`Hire request sent to ${userName}!`)
  }

  return (
    <div className="cards">
      {users.map((item) => (
        <Card
          key={item.id}
          image={item.image}
          user={item.user}
          designation={item.designation}
          description={item.description}
          lf={item.lf}
          tf={item.tf}
          if={item.if}
          onHire={() => handleHire(item.user)}
        />
      ))}
    </div>
  )
}

export default App